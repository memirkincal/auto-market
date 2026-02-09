import React from "react";

export const Logo = ({ className = "w-10 h-10", showText = true }: { className?: string, showText?: boolean }) => {
    return (
        <div className="flex items-center gap-2">
            <svg
                className={className}
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Hexagon Background - Nut/Bolt feel */}
                <path
                    d="M50 5 L93.3 30 V80 L50 105 L6.7 80 V30 L50 5Z"
                    className="fill-primary"
                />

                {/* Inner Cutout - Stylized M */}
                <path
                    d="M30 40 L30 70 M70 40 L70 70 M30 40 L50 60 L70 40"
                    stroke="white"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />

                {/* Mechanical Details */}
                <circle cx="50" cy="25" r="5" fill="white" fillOpacity="0.5" />
            </svg>
            {showText && (
                <div className="flex flex-col">
                    <span className="text-2xl font-bold leading-none tracking-tight text-foreground">
                        Mklips
                    </span>
                    <span className="text-[10px] font-medium text-muted-foreground tracking-wider">
                        OTO BAĞLANTI
                    </span>
                </div>
            )}
        </div>
    );
};
