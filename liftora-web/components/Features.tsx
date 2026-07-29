"use client";

import { CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import SpotlightCard from "@/components/ui/spotlight-card";
import { LayoutDashboard, CheckSquare, ShieldBan, BrainCircuit } from "lucide-react";
import { motion } from "framer-motion";

const features = [
    {
        title: "Home & Dashboard",
        description: "Your central hub for motivation. Track daily progress, visualize streaks, and receive daily inspiration to stay consistent.",
        icon: LayoutDashboard,
        color: "text-gold",
    },
    {
        title: "Task Management",
        description: "Robust weekly calendar view with smart filtering. Organize tasks by priority and never let things slip through the cracks.",
        icon: CheckSquare,
        color: "text-crimson", // Using crimson for task urgency
    },
    {
        title: "App Blocker",
        description: "Eliminate distractions. Select time-consuming apps, set strict daily limits, and gain insights into your screen time patterns.",
        icon: ShieldBan,
        color: "text-gold",
    },
    {
        title: "AI Routine Builder",
        description: "Optimize your day with AI. Generate personalized daily schedules tailored to your specific goals—work, health, or study.",
        icon: BrainCircuit,
        color: "text-crimson",
    },
];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
};

export default function Features() {
    return (
        <section id="features" className="py-24 relative overflow-hidden bg-background">
            <div className="container px-4 md:px-6 relative z-10 mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Four Pillars of <span className="text-gold">Productivity</span>
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Liftora isn't just a to-do list; it's a lifestyle change designed to help you build better habits.
                    </p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {features.map((feature, index) => {
                        const Icon = feature.icon;
                        return (
                            <motion.div key={index} variants={item}>
                                <SpotlightCard className="h-full bg-card/20 backdrop-blur-sm border-white/5 hover:border-gold/30 flex flex-col gap-6 text-center" spotlightColor="rgba(200, 150, 50, 0.15)">
                                    <CardHeader className="items-center">
                                        <div className={`w-12 h-12 rounded-lg bg-secondary/50 flex items-center justify-center mb-4 ${feature.color}`}>
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <CardTitle className="text-xl">{feature.title}</CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <CardDescription className="text-base leading-relaxed">
                                            {feature.description}
                                        </CardDescription>
                                    </CardContent>
                                </SpotlightCard>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
