"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, X, Download, Sliders, Image as ImageIcon, Sparkles, RefreshCcw } from "lucide-react";
import { toast } from "sonner";
import { useSession } from "next-auth/react";

export default function EnhanceImage() {
    const { data: session } = useSession();
    const [imageSrc, setImageSrc] = useState<string | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [dragActive, setDragActive] = useState(false);

    // enhance settings
    const [brightness, setBrightness] = useState(100);
    const [contrast, setContrast] = useState(100);
    const [saturation, setSaturation] = useState(100);
    const [grayscale, setGrayscale] = useState(0);
    const [sepia, setSepia] = useState(0);
    const [blur, setBlur] = useState(0);

    const handleFile = (file: File) => {
        if (!file.type.startsWith("image/")) {
            toast.error("Please upload an image file");
            return;
        }
        const url = URL.createObjectURL(file);
        setImageSrc(url);
        resetSettings();
    };

    const resetSettings = () => {
        setBrightness(100);
        setContrast(100);
        setSaturation(100);
        setGrayscale(0);
        setSepia(0);
        setBlur(0);
    };

    useEffect(() => {
        if (!imageSrc || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = new Image();
        img.src = imageSrc;
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;

            // Clear canvas
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Apply filters
            // Order matches CSS filter string
            ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) grayscale(${grayscale}%) sepia(${sepia}%) blur(${blur}px)`;

            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
    }, [imageSrc, brightness, contrast, saturation, grayscale, sepia, blur]);

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const downloadImage = () => {
        if (!canvasRef.current) return;
        const link = document.createElement("a");
        link.download = "enhanced-image.png";
        link.href = canvasRef.current.toDataURL("image/png");
        link.click();
    };

    return (
        <main className="min-h-screen pt-24 pb-20 px-6">
            <div className="max-w-6xl mx-auto space-y-12">

                {/* Header */}
                <div className="text-center space-y-4">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 font-bold text-sm mb-4">
                        <Sparkles className="w-4 h-4" />
                        <span>Instant Image Enhancer</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
                        Enhance Your <span className="gradient-text">Photos</span>
                    </h1>
                    <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Adjust brightness, contrast, and apply filters directly in your browser.
                    </p>
                </div>

                {/* Main Workspace */}
                <div className="grid lg:grid-cols-12 gap-8">

                    {/* Canvas / Preview Area */}
                    <div className="lg:col-span-8 bg-white/70 dark:bg-[#0f172a]/95 backdrop-blur-xl border border-white/50 dark:border-slate-800 rounded-3xl p-6 shadow-xl min-h-[500px] flex items-center justify-center relative">
                        {!imageSrc ? (
                            <div
                                className={`w-full max-w-xl h-80 border-3 border-dashed rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all gap-4
                                ${dragActive ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 scale-102' : 'border-slate-300 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-slate-50 dark:hover:bg-slate-800/50'}`}
                                onDragEnter={(e) => { e.preventDefault(); e.stopPropagation(); setDragActive(true); }}
                                onDragLeave={(e) => { e.preventDefault(); e.stopPropagation(); setDragActive(false); }}
                                onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                                onDrop={handleDrop}
                                onClick={() => document.getElementById('enhance-upload')?.click()}
                            >
                                <div className="w-20 h-20 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mb-2">
                                    <Upload className="w-10 h-10" />
                                </div>
                                <div className="text-center space-y-2">
                                    <p className="text-xl font-bold text-slate-700 dark:text-slate-200">Upload Photo to Enhance</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">JPG, PNG, WEBP</p>
                                </div>
                                <input
                                    id="enhance-upload"
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
                                />
                            </div>
                        ) : (
                            <div className="relative w-full h-full flex items-center justify-center overflow-auto rounded-xl bg-[url('https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Ftse1.mm.bing.net%2Fth%3Fid%3DOIP.G-e9C-yZkO_hXn_hXj5SgAHaHa%26pid%3DApi&f=1&ipt=5667e8c3a17525aca44c6a49c6769e80e98031d279727af0d91244e8c1568212&ipo=images')]">
                                <canvas ref={canvasRef} className="max-w-full max-h-[600px] object-contain shadow-2xl" />
                                <button onClick={() => setImageSrc(null)} className="absolute top-4 right-4 p-2 bg-white/50 dark:bg-black/50 hover:bg-white dark:hover:bg-black text-slate-700 dark:text-white rounded-full transition-all">
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Controls Sidebar */}
                    <div className="lg:col-span-4 space-y-6">
                        <div className="bg-white/70 dark:bg-[#0f172a]/95 backdrop-blur-xl border border-white/50 dark:border-slate-800 rounded-3xl p-6 shadow-xl h-full">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-bold">
                                    <Sliders className="w-5 h-5" />
                                    <span>Adjustments</span>
                                </div>
                                <button onClick={resetSettings} className="p-2 text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all" title="Reset All">
                                    <RefreshCcw className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm font-semibold">
                                        <span className="text-slate-600 dark:text-slate-400">Brightness</span>
                                        <span className="text-blue-600 dark:text-blue-400">{brightness}%</span>
                                    </div>
                                    <input type="range" min="0" max="200" value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm font-semibold">
                                        <span className="text-slate-600 dark:text-slate-400">Contrast</span>
                                        <span className="text-blue-600 dark:text-blue-400">{contrast}%</span>
                                    </div>
                                    <input type="range" min="0" max="200" value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm font-semibold">
                                        <span className="text-slate-600 dark:text-slate-400">Saturation</span>
                                        <span className="text-blue-600 dark:text-blue-400">{saturation}%</span>
                                    </div>
                                    <input type="range" min="0" max="200" value={saturation} onChange={(e) => setSaturation(Number(e.target.value))} className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                                </div>
                                <hr className="border-slate-100 dark:border-slate-700" />
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm font-semibold">
                                        <span className="text-slate-600 dark:text-slate-400">Grayscale</span>
                                        <span className="text-blue-600 dark:text-blue-400">{grayscale}%</span>
                                    </div>
                                    <input type="range" min="0" max="100" value={grayscale} onChange={(e) => setGrayscale(Number(e.target.value))} className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm font-semibold">
                                        <span className="text-slate-600 dark:text-slate-400">Blur</span>
                                        <span className="text-blue-600 dark:text-blue-400">{blur}px</span>
                                    </div>
                                    <input type="range" min="0" max="10" step="0.5" value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full h-1.5 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600" />
                                </div>
                            </div>

                            <button
                                onClick={downloadImage}
                                disabled={!imageSrc}
                                className="w-full mt-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Download className="w-4 h-4" />
                                Download Result
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    );
}
