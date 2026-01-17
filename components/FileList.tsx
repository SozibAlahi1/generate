"use client";
import { Download, TrendingDown, TrendingUp, ArrowRight } from "lucide-react";
import { formatBytes } from "@/utils/formatBytes";

interface ProcessedFile {
    id: string;
    originalName: string;
    newName: string;
    originalSize: number;
    convertedSize: number;
    url: string;
}

interface FileListProps {
    files: ProcessedFile[];
    targetFormat: string;
}

export default function FileList({ files, targetFormat }: FileListProps) {
    if (files.length === 0) return null;

    const displayExt = targetFormat.split('/')[1].toUpperCase().replace('JPEG', 'JPG');

    return (
        <div className="animate-enter">
            <div className="flex items-center justify-between mb-6 px-2">
                <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200 flex items-center gap-2">
                    <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
                    প্রসেসিং কিউ
                </h3>
                <div className="px-4 py-1.5 bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700 rounded-full text-xs font-bold text-blue-600 dark:text-blue-400 shadow-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                    {displayExt}
                </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {files.map((file) => {
                    const sizeDiff = file.originalSize - file.convertedSize;
                    const savings = Math.round((sizeDiff / file.originalSize) * 100);
                    const isPositive = savings > 0;

                    return (
                        <div key={file.id} className="group bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 flex items-center gap-5 hover:shadow-md transition-all duration-300 animate-enter">
                            <div className="relative w-16 h-16 bg-slate-50 dark:bg-slate-700 rounded-xl overflow-hidden flex-shrink-0 border border-slate-100 dark:border-slate-600 group-hover:border-blue-200 dark:group-hover:border-blue-700 transition-colors">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={file.url} className="w-full h-full object-contain p-1" alt="preview" />
                            </div>
                            <div className="flex-1 min-w-0 py-1">
                                <div className="flex justify-between items-start mb-1">
                                    <p className="font-bold text-slate-700 dark:text-slate-200 truncate pr-3 text-sm" title={file.newName}>{file.newName}</p>
                                    <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1 ${isPositive ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 border-emerald-100 dark:border-emerald-800' : 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30 border-amber-100 dark:border-amber-800'}`}>
                                        {isPositive ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                                        {Math.abs(savings)}%
                                    </span>
                                </div>
                                <div className="flex items-center gap-3 text-xs">
                                    <span className="text-slate-400 dark:text-slate-500 line-through font-medium">{formatBytes(file.originalSize)}</span>
                                    <ArrowRight className="w-3 h-3 text-slate-300 dark:text-slate-600" />
                                    <span className="font-bold text-slate-600 dark:text-slate-300">{formatBytes(file.convertedSize)}</span>
                                </div>
                            </div>
                            <a href={file.url} download={file.newName} className="w-10 h-10 flex items-center justify-center bg-slate-50 dark:bg-slate-700 text-slate-400 dark:text-slate-400 rounded-xl hover:bg-blue-600 dark:hover:bg-blue-600 hover:text-white transition-all shadow-sm hover:shadow-blue-200" title="ডাউনলোড">
                                <Download className="w-5 h-5" />
                            </a>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
