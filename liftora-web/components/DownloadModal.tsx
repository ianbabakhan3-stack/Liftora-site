"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface DownloadModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function DownloadModal({ isOpen, onClose }: DownloadModalProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    transition={{ type: "spring", duration: 0.3 }}
                    className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-white/10 bg-background shadow-2xl shadow-gold/10 p-6 md:p-8"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Close button */}
                    <button
                        onClick={onClose}
                        className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
                    >
                        <X className="h-5 w-5" />
                        <span className="sr-only">Close</span>
                    </button>

                    <div className="text-center">
                        <h3 className="mb-2 text-2xl font-bold tracking-tight text-foreground">
                            Get Liftora
                        </h3>
                        <p className="mb-8 text-sm text-muted-foreground">
                            Choose your platform to download the app and start transforming your life today.
                        </p>

                        <div className="flex flex-col gap-4">
                            {/* App Store Button */}
                            <a
                                href="https://apps.apple.com/us/app/liftora/id6756981292"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-white/5 py-4 transition-all hover:border-gold/30 hover:bg-white/10"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/10 to-gold/0 opacity-0 transition-opacity group-hover:opacity-100" />
                                {/* Apple Logo SVG */}
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 384 512"
                                    className="fill-current text-foreground"
                                >
                                    <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.3 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.3zM34.3 18.2c2.8 34.5-12.7 65.2-36.4 82.5 1.5 3.3 3.6 6.3 6.4 9.1 27.5 27.4 82 23 93.3 6.9 14.4-20.7 7.7-61.3-3.6-81.2-11.4-20.1-34.9-38.3-59.7-37.3zm0 0" />
                                </svg>
                                <div className="flex flex-col items-start leading-none relative z-10">
                                    <span className="text-[10px] text-muted-foreground">Download on the</span>
                                    <span className="text-lg font-semibold text-foreground">App Store</span>
                                </div>
                            </a>

                            {/* Play Store Button */}
                            <a
                                href="http://play.google.com/store/apps/details?id=com.roxy.liftora"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative flex items-center justify-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-white/5 py-4 transition-all hover:border-gold/30 hover:bg-white/10"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-gold/0 via-gold/10 to-gold/0 opacity-0 transition-opacity group-hover:opacity-100" />
                                {/* Google Play Logo SVG */}
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="24"
                                    height="24"
                                    viewBox="0 0 512 512"
                                    className="fill-current text-foreground"
                                >
                                    <path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z" />
                                </svg>
                                <div className="flex flex-col items-start leading-none relative z-10">
                                    <span className="text-[10px] text-muted-foreground">GET IT ON</span>
                                    <span className="text-lg font-semibold text-foreground">Google Play</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}
