"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, X, Download, RefreshCw, Eraser, Image as ImageIcon, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { removeBackground } from "@imgly/background-removal";
import { useSession } from "next-auth/react";

export default function RemoveBackground() {
    const { data: session } = useSession();
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const [processedImage, setProcessedImage] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [dragActive, setDragActive] = useState(false);

    const handleFile = (file: File) => {
        if (!file.type.startsWith("image/")) {
            toast.error("Please upload an image file");
            return;
        }

        const url = URL.createObjectURL(file);
        setImageSrc(url);
        setProcessedImage(null); // Reset previous result
    };

    const processImage = async () => {
        if (!imageSrc) return;

        setIsProcessing(true);
        const loadingToast = toast.loading("Removing background... This may take a moment (downloading AI models).");

        try {
            // Configuration for the library
            // We pass the public path if assets are served locally, or let it fetch from CDN
            // Default behavior fetches from unpkg/jsdelivr which is fine for now
            const blob = await removeBackground(imageSrc, {
                progress: (key: string, current: number, total: number) => {
                    // console.log(`Downloading ${key}: ${current} of ${total}`);
                }
            });
            const url = URL.createObjectURL(blob);
            setProcessedImage(url);
            toast.success("Background removed successfully!");
        } catch (error) {
            console.error(error);
            toast.error("Failed to remove background. Please try another image.");
        } finally {
            toast.dismiss(loadingToast);
            setIsProcessing(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const downloadImage = () => {
        if (!processedImage) return;
        const link = document.createElement("a");
        link.href = processedImage;
        link.download = "removed-bg.png";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <main className="min-h-screen pt-24 pb-20 px-6">
            <div className="max-w-5xl mx-auto space-y-12">

                {/* Header */}
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold text-sm mb-4">
                        <Eraser className="w-4 h-4" />
                        <span>AI Background Remover</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
                        Remove Backgrounds <span className="gradient-text">Instantly</span>
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Upload an image and let our AI automatically remove the background in seconds. Free and client-side processing.
                    </p>
                </div>

                {/* Main Workspace */}
                <div className="bg-white/70 dark:bg-[#0f172a]/95 backdrop-blur-xl border border-white/50 dark:border-slate-800 rounded-3xl p-8 shadow-xl min-h-[500px] flex flex-col items-center justify-center relative overflow-hidden">

                    {!imageSrc ? (
                        <div
                            className={`w-full max-w-2xl h-80 border-3 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all gap-4
                            ${dragActive ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-102' : 'border-slate-300 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
                            onDragEnter={(e) => { e.preventDefault(); e.stopPropagation(); setDragActive(true); }}
                            onDragLeave={(e) => { e.preventDefault(); e.stopPropagation(); setDragActive(false); }}
                            onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                            onDrop={handleDrop}
                            onClick={() => document.getElementById('file-upload')?.click()}
                        >
                            <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-2">
                                <Upload className="w-10 h-10" />
                            </div>
                            <div className="text-center space-y-2">
                                <p className="text-xl font-bold text-slate-700 dark:text-slate-200">Click to upload or drag & drop</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Supported: JPG, PNG, WEBP</p>
                            </div>
                            <input
                                id="file-upload"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                            />
                        </div>
                    ) : (
                        <div className="w-full h-full flex flex-col items-center gap-8">

                            {/* Comparison View */}
                            <div className="flex flex-col md:flex-row gap-8 w-full items-center justify-center">
                                {/* Original */}
                                <div className="space-y-3 w-full max-w-md">
                                    <div className="flex items-center justify-between">
                                        <p className="font-bold text-slate-600 dark:text-slate-400 uppercase text-xs tracking-wider">Original</p>
                                        <button onClick={() => { setImageSrc(null); setProcessedImage(null); }} className="text-red-500 hover:text-red-600 text-xs font-bold flex items-center gap-1">
                                            <X className="w-3 h-3" /> Remove
                                        </button>
                                    </div>
                                    <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={imageSrc} alt="Original" className="w-full h-full object-contain" />
                                    </div>
                                </div>

                                {/* Action Arrow (Desktop) */}
                                <div className="hidden md:flex flex-col items-center gap-2 text-slate-400">
                                    <RefreshCw className={`w-8 h-8 ${isProcessing ? 'animate-spin text-blue-500' : ''}`} />
                                </div>

                                {/* Processed */}
                                <div className="space-y-3 w-full max-w-md">
                                    <div className="flex items-center justify-between">
                                        <p className="font-bold text-slate-600 dark:text-slate-400 uppercase text-xs tracking-wider">Result</p>
                                    </div>
                                    <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-[url('https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.G-e9C-yZkO_hXn_hXj5SgAHaHa%26pid%3DApi&f=1&ipt=5667e8c3a17525aca44c6a49c6769e80e98031d279727af0d91244e8c1568212&ipo=images')] bg-repeat">
                                        {isProcessing ? (
                                            <div className="absolute inset-0 flex items-center justify-center bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
                                                <div className="text-center space-y-3">
                                                    <Loader2 className="w-10 h-10 text-blue-500 animate-spin mx-auto" />
                                                    <p className="font-bold text-slate-700 dark:text-white">Processing...</p>
                                                </div>
                                            </div>
                                        ) : processedImage ? (
                                            /* eslint-disable-next-line @next/next/no-img-element */
                                            <img src={processedImage} alt="Processed" className="w-full h-full object-contain z-10 relative" />
                                        ) : (
                                            <div className="absolute inset-0 flex items-center justify-center text-slate-400 text-sm font-semibold">
                                                Waiting to process...
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex flex-wrap gap-4 items-center justify-center mt-4">
                                {!processedImage && !isProcessing && (
                                    <button
                                        onClick={processImage}
                                        className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all transform hover:-translate-y-1 flex items-center gap-2"
                                    >
                                        <Eraser className="w-5 h-5" />
                                        Remove Background
                                    </button>
                                )}

                                {processedImage && (
                                    <button
                                        onClick={downloadImage}
                                        className="px-8 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/30 transition-all transform hover:-translate-y-1 flex items-center gap-2"
                                    >
                                        <Download className="w-5 h-5" />
                                        Download Image
                                    </button>
                                )}
                            </div>

                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
