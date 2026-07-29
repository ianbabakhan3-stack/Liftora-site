"use client";

import { Button } from "@/components/ui/button";
import { Target, Users, Sparkles } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-24 bg-background border-t border-border/40 overflow-hidden">
            {/* Header Section */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="container px-4 md:px-6 mb-24 text-center mx-auto"
            >
                <h2 className="text-4xl md:text-6xl font-bold mb-6">
                    Driven by <span className="text-transparent bg-clip-text bg-gradient-gold">Purpose</span>
                </h2>
                <p className="text-muted-foreground text-lg md:text-xl max-w-3xl mx-auto">
                    Liftora was born from a simple observation: in a world overflowing with digital distractions, maintaining focus is the ultimate superpower. We built Liftora to give that power back to you.
                </p>
            </motion.div>

            {/* Mission Section */}
            <div className="container px-4 md:px-6 mx-auto">
                <div className="max-w-3xl mx-auto text-center space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h3 className="text-3xl md:text-4xl font-bold">Our Mission</h3>
                        <p className="text-muted-foreground leading-relaxed text-lg mt-4">
                            We empower students, professionals, and dreamers to build disciplined habits and achieve their goals. By combining AI-driven structure with robust distraction blocking, we create an environment where focus thrives.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-wrap justify-center gap-8 md:gap-16 pt-8"
                    >
                        <div className="flex flex-col items-center gap-3">
                            <div className="p-4 rounded-2xl bg-crimson/10 border border-crimson/20">
                                <Target className="h-8 w-8 text-crimson" />
                            </div>
                            <h4 className="font-semibold text-lg">Goal Oriented</h4>
                        </div>
                        <div className="flex flex-col items-center gap-3">
                            <div className="p-4 rounded-2xl bg-gold/10 border border-gold/20">
                                <Users className="h-8 w-8 text-gold" />
                            </div>
                            <h4 className="font-semibold text-lg">User Centric</h4>
                        </div>
                        <div className="flex flex-col items-center gap-3">
                            <div className="p-4 rounded-2xl bg-gold/10 border border-gold/20">
                                <Sparkles className="h-8 w-8 text-gold" />
                            </div>
                            <h4 className="font-semibold text-lg">AI Powered</h4>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
