"use client";
import React, { useCallback, useState } from 'react';
import { ImagePlus } from 'lucide-react';

interface DropZoneProps {
    onFilesAdded: (files: FileList | File[]) => void;
}

export default function DropZone({ onFilesAdded }: DropZoneProps) {
    const [isDragOver, setIsDragOver] = useState(false);

    const handleDragOver = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(true);
    }, []);

    const handleDragLeave = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    }, []);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onFilesAdded(e.dataTransfer.files);
        }
    }, [onFilesAdded]);

    const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onFilesAdded(e.target.files);
        }
    }, [onFilesAdded]);

    return (
        <div
            className={`drop-zone relative group flex flex-col items-center justify-center text-center cursor-pointer min-h-[360px] rounded-[2rem] p-8 sm:p-16 
            backdrop-blur-xl border border-transparent transition-all duration-300
            bg-white/60 dark:bg-[#0f172a]/40 dark:border-blue-500/20 dark:shadow-[0_0_40px_-5px_rgba(59,130,246,0.1)]
            bg-[url("data:image/svg+xml,%3csvg_width='100%25'_height='100%25'_xmlns='http://www.w3.org/2000/svg'%3e%3crect_width='100%25'_height='100%25'_fill='none'_rx='24'_ry='24'_stroke='%233B82F640'_stroke-width='3'_stroke-dasharray='12%2c_12'_stroke-dashoffset='0'_stroke-linecap='square'/%3e%3c/svg%3e")]
            dark:bg-[url("data:image/svg+xml,%3csvg_width='100%25'_height='100%25'_xmlns='http://www.w3.org/2000/svg'%3e%3crect_width='100%25'_height='100%25'_fill='none'_rx='24'_ry='24'_stroke='%2360A5FA40'_stroke-width='3'_stroke-dasharray='12%2c_12'_stroke-dashoffset='0'_stroke-linecap='square'/%3e%3c/svg%3e")]
            ${isDragOver ? 'dragover dark:bg-blue-900/10' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => document.getElementById('hiddenFileInput')?.click()}
        >
            <input
                type="file"
                id="hiddenFileInput"
                multiple
                accept="image/*"
                className="hidden"
                onChange={handleFileInput}
            />

            <div className="w-24 h-24 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center mb-8 shadow-xl shadow-blue-100 dark:shadow-none group-hover:scale-110 transition-transform duration-500 relative">
                <div className="absolute inset-0 bg-blue-50 dark:bg-blue-900/20 rounded-full animate-ping opacity-20"></div>
                <ImagePlus className="w-10 h-10 text-blue-600 dark:text-blue-400" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-white mb-3 tracking-tight">ছবি আপলোড করুন</h3>
            <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md leading-relaxed">ড্র্যাগ অ্যান্ড ড্রপ করুন অথবা ফোল্ডার ব্রাউজ করতে ক্লিক করুন</p>

            <div className="flex flex-wrap justify-center gap-3">
                {['JPG', 'PNG', 'WEBP', 'HEIC'].map((ext) => (
                    <span key={ext} className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 text-[10px] font-bold text-slate-500 dark:text-slate-400 shadow-sm">{ext}</span>
                ))}
            </div>
        </div>
    );
}
