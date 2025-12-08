"use client";

import { useState, useRef } from "react";
import { Download, Share2, RefreshCw, Send, Sparkles } from "lucide-react";
import html2canvas from "html2canvas";
import { cn } from "@/lib/utils";
import { PraiseCard } from "./PraiseCard";
import { useLanguage } from "@/lib/i18n";

export function PraiseGenerator() {
    const { t, language } = useLanguage();
    const [input, setInput] = useState("");
    const [lastInput, setLastInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [praise, setPraise] = useState<string | null>(null);
    const cardRef = useRef<HTMLDivElement>(null);

    const handleGenerate = async () => {
        if (!input.trim()) return;

        setLoading(true);
        setPraise(null);
        setLastInput(input);

        try {
            const res = await fetch('/api/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: input, language }), // Pass language for generation
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Failed to generate praise');
            }

            setPraise(data.praise);
        } catch (error) {
            console.error(error);
            alert(t.error);
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = async () => {
        if (!cardRef.current) return;

        try {
            const canvas = await html2canvas(cardRef.current, {
                backgroundColor: null,
                scale: 2,
            });

            const link = document.createElement("a");
            link.download = `praise.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        } catch (err) {
            console.error("Failed to generate image", err);
        }
    };

    const handleShare = async () => {
        if (!praise) return;

        // Try to share the IMAGE first
        if (cardRef.current && navigator.canShare && navigator.share) {
            try {
                // 1. Generate Image Blob
                const canvas = await html2canvas(cardRef.current, {
                    backgroundColor: null,
                    scale: 2,
                });

                const blob = await new Promise<Blob | null>(resolve =>
                    canvas.toBlob(resolve, 'image/png')
                );

                if (blob) {
                    const file = new File([blob], 'praise.png', { type: 'image/png' });
                    const shareData = {
                        files: [file],
                        title: t.shareTitle,
                        text: praise,
                        // Remove URL to prioritize image sharing on some platforms,
                        // or keep it if you want both. Usually removing URL makes image the hero.
                    };

                    // 2. Check if we can share this file
                    if (navigator.canShare(shareData)) {
                        await navigator.share(shareData);
                        return; // Success!
                    }
                }
            } catch (err) {
                console.warn('Image sharing failed, falling back to text/url', err);
            }
        }

        // Fallback: Share Text + URL
        if (navigator.share) {
            try {
                await navigator.share({
                    title: t.shareTitle,
                    text: praise,
                    url: window.location.href,
                });
            } catch (err) {
                console.log('Error sharing', err);
            }
        } else {
            // Copy to clipboard fallback
            navigator.clipboard.writeText(praise);
            alert(t.copySuccess);
        }
    };

    return (
        <div className="w-full max-w-2xl mx-auto px-4 flex flex-col items-center gap-12 py-8">

            {!praise ? (
                <div className={cn("w-full transition-all duration-500 flex flex-col items-center", loading ? "opacity-50 pointer-events-none" : "opacity-100")}>
                    <div className="text-center mb-10 space-y-3">
                        <h2 className="text-4xl md:text-5xl font-serif font-medium text-gray-800 tracking-tight">
                            {t.title}
                        </h2>
                        <p className="text-gray-400 font-light text-lg tracking-wide">
                            {t.subtitle}
                        </p>
                    </div>

                    <div className="relative group max-w-lg w-full mx-auto">
                        {/* Soft shadow glow */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-200 to-pink-200 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-1000" />

                        <div className="relative flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 p-3 focus-within:ring-2 ring-orange-100 transition-all">
                            <textarea
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleGenerate();
                                    }
                                }}
                                placeholder={t.placeholder}
                                className="w-full bg-transparent text-gray-800 px-4 py-3 outline-none placeholder:text-gray-300 text-lg resize-none min-h-[120px]"
                                autoFocus
                            />
                            <div className="flex justify-end px-2 pb-1">
                                <button
                                    onClick={handleGenerate}
                                    disabled={!input.trim() || loading}
                                    className="p-3 bg-gray-900 hover:bg-black text-white rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2"
                                >
                                    {loading ? (
                                        <RefreshCw className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <>
                                            <span className="text-sm font-medium">{t.generate}</span>
                                            <Sparkles className="w-4 h-4" />
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 w-full flex flex-col items-center gap-10">
                    <PraiseCard
                        ref={cardRef as any}
                        praise={praise}
                        initialInput={lastInput}
                        id="praise-card"
                    />

                    <div className="flex items-center gap-4">
                        <button
                            onClick={handleDownload}
                            className="flex items-center gap-2 px-8 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-black transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 transform duration-300"
                        >
                            <Download className="w-4 h-4" />
                            {t.download}
                        </button>
                        <button
                            onClick={handleShare}
                            className="flex items-center gap-2 px-8 py-3 bg-white text-gray-600 rounded-full font-medium hover:bg-gray-50 transition-colors border border-gray-200 shadow-sm"
                        >
                            <Share2 className="w-4 h-4" />
                            {t.share}
                        </button>
                    </div>

                    <button
                        onClick={() => {
                            setInput("");
                            setPraise(null);
                        }}
                        // -- MODIFIED: Prominent Button Style --
                        className="mt-4 px-8 py-3 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full font-medium transition-all flex items-center gap-2 shadow-sm hover:shadow-md"
                    >
                        <RefreshCw className="w-4 h-4" />
                        {t.oneMore}
                    </button>
                </div>
            )}
        </div>
    );
}
