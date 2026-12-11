import React from 'react';

export const GlobalMarkets: React.FC = () => {
    return (
        <div id="global-markets" className="space-y-4 bg-gradient-to-br from-spizena-green-900 via-spizena-green-800 to-emerald-950 p-5 rounded-2xl border border-spizena-yellow-400/30 shadow-lg text-white">
            {/* Heading */}
            <div>
                <span className="text-xs font-bold uppercase tracking-wider text-spizena-yellow-400 block">Exporting to</span>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                    Global Markets
                </h2>
            </div>

            {/* World Map Visual Container */}
            <div className="relative w-full h-48 sm:h-56 bg-spizena-green-950/70 rounded-xl overflow-hidden border border-emerald-500/30 p-2 flex items-center justify-center">

                {/* World Map Vector Illustration */}
                <svg className="w-full h-full text-emerald-400/35 opacity-90" viewBox="0 0 1000 500" fill="currentColor">
                    <path d="M 150 120 Q 200 100 280 140 T 250 250 T 160 220 Z" />
                    <path d="M 280 280 Q 320 320 300 420 T 240 380 Z" />
                    <path d="M 480 100 Q 560 90 600 150 T 520 200 Z" />
                    <path d="M 490 220 Q 580 230 570 360 T 510 320 Z" />
                    <path d="M 620 120 Q 800 100 880 220 T 680 280 Z" />
                    <path d="M 800 340 Q 880 340 860 420 T 780 400 Z" />
                </svg>

                {/* Dynamic Connection Lines & Glowing Golden Nodes */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 500" fill="none">
                    <circle cx="680" cy="230" r="10" fill="#ffd000" className="animate-ping opacity-75" />
                    <circle cx="680" cy="230" r="7" fill="#ffd000" />
                    <text x="688" y="215" fill="#ffd000" fontSize="16" fontWeight="bold">INDIA</text>

                    <path d="M 680 230 Q 600 120 530 140" stroke="#ffd000" strokeWidth="3" strokeDasharray="5 5" className="animate-pulse" />
                    <circle cx="530" cy="140" r="5" fill="#6ee7b7" />

                    <path d="M 680 230 Q 620 180 590 210" stroke="#ffd000" strokeWidth="3" strokeDasharray="4 4" />
                    <circle cx="590" cy="210" r="5" fill="#6ee7b7" />

                    <path d="M 680 230 Q 400 60 220 160" stroke="#ffd000" strokeWidth="3" strokeDasharray="6 6" />
                    <circle cx="220" cy="160" r="5" fill="#6ee7b7" />

                    <path d="M 680 230 Q 750 180 820 200" stroke="#ffd000" strokeWidth="3" strokeDasharray="4 4" />
                    <circle cx="820" cy="200" r="5" fill="#6ee7b7" />

                    <path d="M 680 230 Q 600 280 530 300" stroke="#ffd000" strokeWidth="3" strokeDasharray="5 5" />
                    <circle cx="530" cy="300" r="5" fill="#6ee7b7" />
                </svg>

            </div>

        </div>
    );
};
