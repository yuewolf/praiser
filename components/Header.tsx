"use client";

import Link from 'next/link';
import { Sparkles, Globe, ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/lib/i18n';
import { useState, useRef, useEffect } from 'react';

export function Header({ className }: { className?: string }) {
    const { language, setLanguage, availableLanguages } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const currentLabel = availableLanguages.find(l => l.code === language)?.label || 'Language';

    return (
        <header className={cn("w-full py-4 px-4 flex items-center justify-between border-b border-black/5 bg-white/50 backdrop-blur-sm sticky top-0 z-50", className)}>
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
                <div className="p-1.5 bg-gradient-to-tr from-orange-400 to-pink-500 rounded-lg shadow-sm">
                    <Sparkles className="w-4 h-4 text-white" />
                </div>
                <h1 className="text-lg font-bold text-gray-800 tracking-tight">
                    Praiser
                </h1>
            </Link>
            <div className="flex items-center gap-4">

                {/* Custom Language Dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex items-center gap-2 px-3 py-1.5 bg-white/60 hover:bg-white rounded-full transition-all cursor-pointer border border-transparent hover:border-gray-200 shadow-sm text-sm font-medium text-gray-600 hover:text-gray-900"
                    >
                        <Globe className="w-3.5 h-3.5 text-gray-500" />
                        <span>{currentLabel}</span>
                        <ChevronDown className={cn("w-3 h-3 text-gray-400 transition-transform duration-200", isOpen && "rotate-180")} />
                    </button>

                    <div
                        className={cn(
                            "absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-1 transition-all origin-top-right z-50",
                            isOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none"
                        )}
                    >
                        {availableLanguages.map((lang) => (
                            <button
                                key={lang.code}
                                onClick={() => {
                                    setLanguage(lang.code);
                                    setIsOpen(false);
                                }}
                                className={cn(
                                    "w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between",
                                    language === lang.code
                                        ? "bg-orange-50 text-orange-900 font-medium"
                                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                )}
                            >
                                {lang.label}
                                {language === lang.code && <Check className="w-3.5 h-3.5 text-orange-500" />}
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </header>
    );
}
