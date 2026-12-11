import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Film, Leaf, Pause, Play, Sparkles, VolumeX } from 'lucide-react';
import { ProductImage } from './ProductImage';

interface ReelScene {
    id: string;
    image: string;
    stage: string;
    title: string;
    caption: string;
}

const REEL_SCENES: ReelScene[] = [
    {
        id: 'harvest-tomato',
        image: '/images/catalog/tomato.jpg',
        stage: '01 • Farm Harvest',
        title: 'Sun-Ripened Indian Tomatoes',
        caption: 'Hand-picked at peak freshness from fertile Tamil Nadu farms.',
    },
    {
        id: 'sort-onion-chilli',
        image: '/images/catalog/onion.jpg',
        stage: '02 • Cleaned & Sorted',
        title: 'Farm-Fresh Onions & Green Chillies',
        caption: 'Carefully cleaned, graded for size, and inspected for export quality.',
    },
    {
        id: 'vibrant-chilli',
        image: '/images/catalog/green-chilli.jpg',
        stage: '03 • Quality Grading',
        title: 'Crisp Green Chillies & Potatoes',
        caption: 'Selected for natural colour, aroma, and uniform international standards.',
    },
    {
        id: 'roots-carrots',
        image: '/images/catalog/carrot.jpg',
        stage: '04 • Hygienic Processing',
        title: 'Fresh Carrots, Potatoes & Root Produce',
        caption: 'Washed and prepared under strict food-safety protocols.',
    },
    {
        id: 'leafy-greens',
        image: '/images/catalog/cabbage.jpg',
        stage: '05 • Leafy & Green Care',
        title: 'Fresh Cabbage, Okra & Moringa Pods',
        caption: 'Handled with temperature-conscious care from farm to packing.',
    },
    {
        id: 'export-ready',
        image: '/images/catalog/okra.jpg',
        stage: '06 • Export Packing',
        title: 'Packed & Ready for Global Dispatch',
        caption: 'Export-grade packaging tailored for sea and air freight worldwide.',
    },
];

export const VideoShowcase: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const shouldReduceMotion = useReducedMotion();

    useEffect(() => {
        if (!isPlaying || shouldReduceMotion) return;
        const timer = window.setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % REEL_SCENES.length);
        }, 3800);
        return () => window.clearInterval(timer);
    }, [isPlaying, shouldReduceMotion]);

    const currentScene = REEL_SCENES[activeIndex];

    return (
        <section className="bg-gradient-to-b from-white to-emerald-50/40 py-10 sm:py-12 border-b border-emerald-100">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="rounded-3xl bg-gradient-to-br from-spizena-green-900 via-spizena-green-800 to-emerald-950 p-5 sm:p-8 shadow-xl border border-spizena-yellow-400/30 animate-videoGlow">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

                        {/* Left Info Column */}
                        <div className="lg:col-span-5 text-white space-y-4">
                            <div className="inline-flex items-center gap-2 rounded-full bg-spizena-yellow-400/15 border border-spizena-yellow-400/40 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-spizena-yellow-400">
                                <Film className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Farm-to-Export Showcase</span>
                            </div>

                            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                                Watch Our Products in Action
                            </h2>

                            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
                                Experience the freshness of Indian vegetables — from farm harvest, cleaning, and sorting to export-grade packaging for global markets.
                            </p>

                            <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold text-emerald-100">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 border border-white/15">
                                    <Leaf className="w-3.5 h-3.5 text-spizena-yellow-400" aria-hidden="true" />
                                    Tomatoes, Onions & Chillies
                                </span>
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 border border-white/15">
                                    <Sparkles className="w-3.5 h-3.5 text-spizena-yellow-400" aria-hidden="true" />
                                    Potatoes, Carrots & Leafy Greens
                                </span>
                            </div>

                            {/* Scene Selector Pills */}
                            <div className="pt-2 flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    onClick={() => setIsPlaying((prev) => !prev)}
                                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-spizena-yellow-400 to-amber-400 px-5 py-2.5 text-xs sm:text-sm font-black text-spizena-green-900 shadow-md hover:from-amber-300 hover:to-spizena-yellow-400 transition-all duration-300"
                                >
                                    {isPlaying ? (
                                        <>
                                            <Pause className="w-4 h-4" aria-hidden="true" />
                                            <span>Pause Reel</span>
                                        </>
                                    ) : (
                                        <>
                                            <Play className="w-4 h-4" aria-hidden="true" />
                                            <span>Resume Reel</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Right Promotional Video-Style Reel Frame */}
                        <div className="lg:col-span-7">
                            <div className="relative overflow-hidden rounded-2xl border-2 border-spizena-yellow-400/50 bg-spizena-green-950 shadow-2xl aspect-[16/9] group">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={currentScene.id}
                                        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.25, scale: 1.02 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0.25 }}
                                        transition={{ duration: 0.75, ease: 'easeInOut' }}
                                        className="absolute inset-0"
                                    >
                                        <ProductImage
                                            src={currentScene.image}
                                            alt={currentScene.title}
                                            loading="lazy"
                                            className={`h-full w-full object-cover ${isPlaying && !shouldReduceMotion ? 'animate-kenBurns' : ''}`}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/15" />
                                    </motion.div>
                                </AnimatePresence>

                                {/* Top Subtle Status Pill (no play-triangle overlay) */}
                                <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-spizena-green-900/80 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-spizena-yellow-400 border border-spizena-yellow-400/30">
                                        <span className={`h-2 w-2 rounded-full bg-emerald-400 ${isPlaying && !shouldReduceMotion ? 'animate-pulse' : ''}`} />
                                        {currentScene.stage}
                                    </span>
                                    <span className="inline-flex items-center gap-1 rounded-full bg-black/55 backdrop-blur-md px-2.5 py-1 text-[10px] font-semibold text-white/90 border border-white/15">
                                        <VolumeX className="w-3 h-3" aria-hidden="true" />
                                        Muted Loop
                                    </span>
                                </div>

                                {/* Bottom Caption & Progress Controls */}
                                <div className="absolute bottom-0 left-0 right-0 z-10 p-4 sm:p-5">
                                    <h3 className="text-base sm:text-xl font-black text-white drop-shadow">
                                        {currentScene.title}
                                    </h3>
                                    <p className="mt-0.5 text-xs sm:text-sm text-emerald-100/95 line-clamp-2">
                                        {currentScene.caption}
                                    </p>

                                    {/* Scene Progress Dots */}
                                    <div className="mt-3 flex items-center gap-1.5">
                                        {REEL_SCENES.map((scene, idx) => (
                                            <button
                                                key={scene.id}
                                                type="button"
                                                onClick={() => setActiveIndex(idx)}
                                                aria-label={`View scene ${idx + 1}: ${scene.title}`}
                                                className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeIndex
                                                        ? 'flex-1 bg-spizena-yellow-400'
                                                        : 'w-6 bg-white/35 hover:bg-white/65'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};
