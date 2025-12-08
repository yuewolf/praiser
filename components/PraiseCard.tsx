import { cn } from "@/lib/utils";
import { Quote } from "lucide-react";
import { forwardRef } from "react";

interface PraiseCardProps {
    praise: string;
    initialInput?: string; // The user's input (e.g., "My Coffee")
    className?: string;
    id?: string;
}

export const PraiseCard = forwardRef<HTMLDivElement, PraiseCardProps>(({ praise, initialInput, className, id }, ref) => {
    return (
        <div
            ref={ref}
            id={id}
            className={cn(
                "relative overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-2xl p-8 md:p-12 max-w-lg w-full text-center group",
                className
            )}
        >
            {/* Decorative gradient orb - Warm/Fresh Theme */}
            <div className="absolute -top-32 -right-32 w-80 h-80 bg-orange-100 rounded-full blur-3xl opacity-60" />
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-pink-100 rounded-full blur-3xl opacity-60" />

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center gap-6">

                {/* User Input Display */}
                {initialInput && (
                    <div className="inline-block px-4 py-1.5 rounded-full bg-gray-50 border border-gray-100 text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">
                        {initialInput}
                    </div>
                )}

                {/* Replaced Icon with Text for better html2canvas compatibility */}
                <span className="text-6xl text-orange-300 opacity-60 font-serif leading-none h-8 mb-4">
                    &ldquo;
                </span>

                <p className="text-2xl md:text-3xl font-serif leading-relaxed text-gray-800">
                    {praise}
                </p>

                <div className="w-12 h-1 bg-gradient-to-r from-orange-300 to-pink-300 rounded-full opacity-60" />

                <div className="text-xs font-medium tracking-widest text-gray-300 uppercase">
                    Praiser.ai
                </div>
            </div>
        </div>
    );
});

PraiseCard.displayName = "PraiseCard";
