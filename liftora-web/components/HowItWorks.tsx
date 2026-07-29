"use client";

import { motion } from "framer-motion";
import SpotlightCard from "@/components/ui/spotlight-card";

const steps = [
    {
        number: "01",
        title: "Set Your Goals",
        description: "Tell Liftora what you want to achieve. Whether it's learning a language, exercising daily, or deep work.",
    },
    {
        number: "02",
        title: "Get Your Plan",
        description: "Our AI generates a custom daily schedule efficiently interspersed with breaks and deep work sessions.",
    },
    {
        number: "03",
        title: "Execute & Track",
        description: "Follow the routine. Use the focus timer for tasks and the app blocker to stay off social media.",
    },  
    {
        number: "04",
        title: "Earn Rewards",
        description: "Complete tasks to earn XP. Level up your profile, unlock badges, and see your consistency streak grow.",
    }
];

export default function HowItWorks() {
    return (
        <section className="py-24 bg-zinc-950/50 relative border-t border-white/5">
            <div className="container px-4 md:px-6 mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">Simple Steps to <span className="text-gold">Success</span></h2>
                    <p className="text-muted-foreground text-lg">
                        Liftora bridges the gap between intention and action. Here is how you go from chaos to clarity.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative group h-full"
                        >
                            <SpotlightCard
                                className="h-full bg-zinc-900/40 backdrop-blur-md border border-white/10 hover:border-gold/30 rounded-2xl p-8 flex flex-col items-center text-center group transition-all duration-300 relative overflow-hidden"
                                spotlightColor="rgba(255, 215, 0, 0.1)"
                            >


                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-zinc-800 to-black border border-white/10 flex items-center justify-center mb-6 shadow-xl group-hover:shadow-[0_0_30px_-10px_rgba(255,215,0,0.3)] transition-all duration-500">
                                    <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-gold to-orange-500">
                                        {step.number}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-gold transition-colors">{step.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed flex-grow">
                                    {step.description}
                                </p>
                            </SpotlightCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
