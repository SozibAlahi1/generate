"use client";

import { useState, useEffect, useCallback } from "react";
import JSZip from "jszip";
import DropZone from "@/components/DropZone";
import FileList from "@/components/FileList";
import SettingsPanel from "@/components/SettingsPanel";
import PremiumModal from "@/components/PremiumModal";
import LoadingOverlay from "@/components/LoadingOverlay";
import { convertImage } from "@/utils/convertImage";
import { formatBytes } from "@/utils/formatBytes";
import { useSession } from "next-auth/react";
import { toast } from "sonner";

interface ProcessedFile {
  id: string;
  originalName: string;
  newName: string;
  originalSize: number;
  convertedSize: number;
  blob: Blob;
  url: string;
}

export default function Home() {
  const { data: session } = useSession();

  // State
  const [files, setFiles] = useState<ProcessedFile[]>([]);
  const [format, setFormat] = useState("image/webp");
  const [quality, setQuality] = useState(80);
  const [isProcessing, setIsProcessing] = useState(false);
  const [loadingText, setLoadingText] = useState("");
  const [showPremiumModal, setShowPremiumModal] = useState(false);

  // Stats
  const [originalTotalSize, setOriginalTotalSize] = useState(0);
  const [convertedTotalSize, setConvertedTotalSize] = useState(0);

  const [config, setConfig] = useState({
    freeLimit: 5,
    premiumLimit: 1000,
    maintenanceMode: false,
    announcement: ""
  });

  // Calculate Limit based on Premium Status // DEPENDS ON CONFIG NOW
  const isPremium = session?.user?.isPremium === true;
  const BATCH_LIMIT = isPremium ? config.premiumLimit : config.freeLimit;

  useEffect(() => {
    // Fetch Config
    fetch("/api/config")
      .then(res => res.json())
      .then(data => {
        if (data) {
          setConfig({
            freeLimit: data.freeLimit || 5,
            premiumLimit: data.premiumLimit || 1000,
            maintenanceMode: data.maintenanceMode || false,
            announcement: data.announcement || ""
          });
        }
      })
      .catch(err => console.error("Failed to load config", err));
  }, []);

  const handleFilesAdded = useCallback(async (newFiles: FileList | File[]) => {
    const imageFiles = Array.from(newFiles).filter(file => file.type.startsWith('image/'));

    if (imageFiles.length === 0) {
      toast.error("দয়া করে শুধুমাত্র ছবি (Image) ফাইল আপলোড করুন।");
      return;
    }

    // Check Limit (Dynamic)
    const currentCount = files.length;
    const remainingSlots = BATCH_LIMIT - currentCount;

    if (remainingSlots <= 0) {
      setShowPremiumModal(true);
      return;
    }

    // If new files exceed remaining slots, only take what fits? Or show modal?
    // User logic: "When above 5".
    if (imageFiles.length > remainingSlots) {
      setShowPremiumModal(true);
      return;
    }

    setIsProcessing(true);
    setLoadingText(`0/${imageFiles.length} সম্পন্ন`);

    let completedCount = 0;
    const newProcessedFiles: ProcessedFile[] = [];
    let newOriginalSize = 0;
    let newConvertedSize = 0;

    let targetExt = format.split('/')[1];
    if (targetExt === 'jpeg') targetExt = 'jpg';

    for (const file of imageFiles) {
      try {
        const convertedBlob = await convertImage(file, format, quality);
        const newFileName = file.name.replace(/\.[^/.]+$/, "") + `.${targetExt}`;
        const url = URL.createObjectURL(convertedBlob);

        // Log Activity to Server
        if (session?.user) {
          fetch('/api/log', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fileName: file.name,
              fileSize: convertedBlob.size,
              format: targetExt,
              action: 'convert'
            })
          }).catch(e => console.error("Logging failed", e));
        }

        const fileData: ProcessedFile = {
          id: Date.now() + Math.random().toString(36).substr(2, 9),
          originalName: file.name,
          newName: newFileName,
          originalSize: file.size,
          convertedSize: convertedBlob.size,
          blob: convertedBlob,
          url: url
        };

        newProcessedFiles.push(fileData);
        newOriginalSize += file.size;
        newConvertedSize += convertedBlob.size;

      } catch (error) {
        console.error("Conversion failed", error);
      }

      completedCount++;
      setLoadingText(`${completedCount}/${imageFiles.length} সম্পন্ন`);
    }

    setFiles(prev => [...prev, ...newProcessedFiles]);
    setOriginalTotalSize(prev => prev + newOriginalSize);
    setConvertedTotalSize(prev => prev + newConvertedSize);
    setIsProcessing(false);

  }, [files, format, quality, BATCH_LIMIT, session?.user]);

  const downloadAllZip = async () => {
    if (files.length === 0) return;

    setIsProcessing(true);
    const zip = new JSZip();
    const ext = files[0].newName.split('.').pop();
    const folder = zip.folder(`${ext}_images`);

    files.forEach(file => {
      if (folder) folder.file(file.newName, file.blob);
    });

    try {
      const content = await zip.generateAsync({ type: "blob" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(content);
      link.download = `converted_images_${Date.now()}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error("Zip failed", err);
      toast.error("ZIP ফাইল তৈরিতে সমস্যা হয়েছে।");
    } finally {
      setIsProcessing(false);
    }
  };

  const savedSize = originalTotalSize - convertedTotalSize;
  const savedSizeText = savedSize >= 0
    ? formatBytes(savedSize)
    : "+" + formatBytes(Math.abs(savedSize));

  if (config.maintenanceMode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-4 text-center">
        <div className="max-w-md">
          <div className="mb-6 flex justify-center">
            <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center text-amber-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></svg>
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-4">Under Maintenance</h1>
          <p className="text-slate-400 mb-6">
            {config.announcement || "We are currently performing scheduled maintenance. Please check back later."}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col">
      {config.announcement && (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center py-2 px-4 text-sm font-medium">
          📣 {config.announcement}
        </div>
      )}

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">

          {/* Sidebar / Settings */}
          <SettingsPanel
            quality={quality}
            setQuality={setQuality}
            format={format}
            setFormat={setFormat}
            onDownloadAll={downloadAllZip}
            totalFiles={files.length}
            savedSize={savedSizeText}
            isProcessing={isProcessing}
            canDownload={files.length > 0}
            user={session?.user || null}
            usageCount={files.length}
            limit={BATCH_LIMIT}
            isPremium={isPremium}
          />

          {/* Main Workspace */}
          <div className="lg:col-span-8 space-y-8 animate-enter" style={{ animationDelay: "0.2s" }}>
            <DropZone onFilesAdded={handleFilesAdded} />
            <FileList files={files} targetFormat={format} />
          </div>
        </div>
      </main>

      <PremiumModal isOpen={showPremiumModal} onClose={() => setShowPremiumModal(false)} freeLimit={config.freeLimit} />

      {isProcessing && (
        <div className="fixed inset-0 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm z-[60] flex items-center justify-center">
          <LoadingOverlay isVisible={true} progress={loadingText} />
        </div>
      )}

    </div>
  );
}
