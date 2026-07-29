"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Alex M.",
        role: "Software Engineer",
        content: "I used to struggle with context switching. Liftora's AI routine planner literally saved my career. The focus mode is a game changer.",
        rating: 5
    },
    {
        name: "Sarah K.",
        role: "Medical Student",
        content: "The app blocker is the only reason I passed my exams. It's strict but necessary. I love the gamified streaks too!",
        rating: 5
    },
    {
        name: "James R.",
        role: "Freelancer",
        content: "Finally, a productivity app that doesn't feel like a chore. The design is beautiful and the AI suggestions are actually useful.",
        rating: 5
    },
    {
        name: "Emily W.",
        role: "Artist",
        content: "It helps me structure my creative time without feeling rigid. The dark mode aesthetic is stunning.",
        rating: 4
    },
    {
        name: "Michael T.",
        role: "Entrepreneur",
        content: "Liftora replaced three other apps for me. Habit tracking, blocking, and planning all in one. Highly recommend.",
        rating: 5
    }
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-background overflow-hidden relative">
            <div className="container px-4 md:px-6 mx-auto mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
                    Loved by High <span className="text-crimson">Performers</span>
                </h2>
            </div>

            <div className="relative flex overflow-x-hidden">
                <div className="flex animate-marquee whitespace-nowrap gap-6 py-4">
                    {[...testimonials, ...testimonials].map((testimonial, index) => (
                        <div
                            key={index}
                            className="w-[350px] md:w-[450px] flex-shrink-0 p-6 md:p-8 rounded-2xl bg-zinc-900/50 border border-white/5 hover:border-crimson/20 transition-colors duration-300"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`w-4 h-4 ${i < testimonial.rating ? "fill-gold text-gold" : "fill-zinc-800 text-zinc-800"}`}
                                    />
                                ))}
                            </div>
                            <p className="text-base md:text-lg text-zinc-300 mb-6 whitespace-normal leading-relaxed">
                                "{testimonial.content}"
                            </p>
                            <div>
                                <p className="font-bold text-foreground">{testimonial.name}</p>
                                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Gradient Fade for Marquee */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent pointer-events-none" />
            </div>

            <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
        </section>
    );
}
