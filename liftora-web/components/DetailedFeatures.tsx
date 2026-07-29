"use client";

import { motion } from "framer-motion";
import { BrainCircuit, ShieldBan, Trophy, Crown, Medal, Smartphone, Zap, Clock } from "lucide-react";
import Image from "next/image";

const features = [
    {
        title: "AI Routine Generator",
        description: "Stop guessing what to do next. Our advanced AI analyzes your goals, energy levels, and schedule to build the perfect daily routine for you. Adapts to your life in real-time.",
        icon: BrainCircuit,
        image: "/assets/app-images/profile.png",
        color: "from-gold/20 to-gold/5",
        accent: "text-gold",
        badge: "Smart Planning",
        benefits: ["Custom daily schedule generation", " adapting to your energy levels", "Syncs across all devices"]
    },
    {
        title: "Focus & App Blocker",
        description: "Reclaim your attention. Identify your biggest time-wasters and set strict or flexible limits. Our intelligent blocker prevents doom-scrolling and nudges you back to what matters most.",
        icon: ShieldBan,
        image: "/assets/app-images/app-blocker.png",
        color: "from-crimson/20 to-crimson/5",
        accent: "text-crimson",
        badge: "Deep Work",
        benefits: ["Block distracting apps instantly", "Strict & flexible lock modes", "Usage analytics & reports"]
    },
    {
        title: "Gamified Progress",
        description: "Level up your life literally. Earn XP for completing tasks, maintain streaks to unlock rare badges, and compete on leaderboards. We turn mundane habits into an addictive game.",
        icon: Trophy,
        image: "/assets/app-images/streaks.png",
        color: "from-zinc-800 to-zinc-900",
        accent: "text-emerald-500",
        badge: "Stay Motivated",
        benefits: ["Earn XP for every task", "Unlock rare achievement badges", "Compete on global leaderboards"]
    },
    {
        title: "Rewards System",
        description: "Turn productivity into prizes. Earn gems for every completed task and streak milestone. Use them to unlock exclusive content, custom themes, and streak freezes.",
        icon: Medal,
        image: "/assets/app-images/rewards.png",
        color: "from-orange-500/20 to-red-500/5",
        accent: "text-orange-500",
        badge: "Earn & Unlock",
        benefits: ["Redeem gems for real rewards", "Unlock custom app themes", "Purchase streak freezes"]
    },
    {
        title: "Premium Experience",
        description: "Unlock your full potential. Get unlimited AI generations, advanced blocker analytics, extended streak protection, and a completely ad-free experience with Liftora Pro.",
        icon: Crown,
        image: "/assets/app-images/premium-subscription.png",
        color: "from-purple-500/20 to-pink-500/5",
        accent: "text-purple-500",
        badge: "Go Unlimited",
        benefits: ["Unlimited AI routine generation", "Advanced detailed statistics", "Priority support & Ad-free"]
    }
];

export default function DetailedFeatures() {
    return (
        <section className="py-24 bg-background relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/3 left-0 w-72 h-72 bg-gold/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-crimson/5 rounded-full blur-[120px]" />
            </div>

            <div className="container px-4 md:px-6 relative z-10 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-muted-foreground mb-4"
                    >
                        <Zap className="mr-2 h-3.5 w-3.5 text-gold" />
                        <span>Power Under the Hood</span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-5xl font-bold mb-6"
                    >
                        Complete Control Over <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-white to-gold">Your Digital Life</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-muted-foreground"
                    >
                        Liftora combines three powerful tools into one seamless ecosystem.
                    </motion.p>
                </div>

                <div className="space-y-24">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.7 }}
                            className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 md:gap-20`}
                        >
                            <div className="flex-1 space-y-8">
                                <div className={`inline-flex items-center rounded-md border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium ${feature.accent}`}>
                                    {feature.badge}
                                </div>
                                <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                                    {feature.title}
                                </h3>
                                <p className="text-lg text-muted-foreground leading-relaxed">
                                    {feature.description}
                                </p>
                                <ul className="space-y-4 pt-4">
                                    {feature.benefits.map((benefit, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${feature.accent} bg-white/5`}>
                                                <CheckIcon />
                                            </div>
                                            <span className="text-sm md:text-base text-zinc-300">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex-1 relative w-full py-12 flex justify-center items-center group perspective-1000">
                                {/* Phone Container */}
                                <div className="relative w-[280px] md:w-[320px] aspect-[9/19] rounded-[2rem] overflow-hidden shadow-2xl border-[8px] border-zinc-900 bg-zinc-950 transform transition-all duration-700 group-hover:rotate-y-6 group-hover:scale-105 group-hover:shadow-gold/10">
                                    <Image
                                        src={feature.image}
                                        alt={feature.title}
                                        fill
                                        className="object-fill"
                                    />

                                    {/* Screen Glare */}
                                    <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent z-10 pointer-events-none" />
                                </div>

                                {/* Background Ambient Glow */}
                                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-br ${feature.color} blur-[100px] opacity-20 -z-10`} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function CheckIcon() {
    return (
        <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" /></svg>
    )
}
