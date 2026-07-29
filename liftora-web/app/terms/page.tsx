"use client";

import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-background pt-24">
            <div className="container px-4 md:px-6 mb-24 max-w-6xl mx-auto relative z-10">
                <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-24 mb-24 pt-10">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex-1 text-center md:text-left"
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                            Terms of <span className="text-transparent bg-clip-text bg-gradient-crimson">Service</span>
                        </h1>
                        <p className="text-muted-foreground text-xl md:max-w-xl mx-auto md:mx-0">
                            Please read our terms carefully to understand your rights and responsibilities.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7 }}
                        className="flex-1 flex justify-center md:justify-end"
                    >
                        <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
                            {/* Glow Effect */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-crimson/20 rounded-full blur-[80px]" />

                            <motion.div
                                animate={{
                                    y: [0, -15, 0],
                                    rotate: [0, -5, 0, 5, 0]
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 9,
                                    ease: "easeInOut"
                                }}
                                whileHover={{ scale: 1.05 }}
                                className="w-full h-full relative z-10"
                            >
                                <Image
                                    src="/assets/terms-visual.png"
                                    alt="Terms of Service"
                                    fill
                                    className="object-contain drop-shadow-2xl"
                                    priority
                                />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                <div className="max-w-4xl mx-auto space-y-8 text-muted-foreground leading-relaxed">
                    <p className="text-sm text-muted-foreground/60">Effective Date: 3/25/2026</p>
                    <p className="text-base md:text-lg">By accessing or using Liftora (the &ldquo;Service&rdquo;), you agree to these Terms.</p>

                    <PolicySection title="1. Use of the Service" delay={0.1}>
                        <p className="mb-4">You agree to:</p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-gold">
                            <li>Use the app only for lawful purposes</li>
                            <li>Not exploit, hack, or disrupt the Service</li>
                            <li>Not misuse features including the app blocker, AI tools, or reward systems</li>
                        </ul>
                        <p className="mt-4">We reserve the right to suspend or terminate accounts that violate these rules.</p>
                    </PolicySection>

                    <PolicySection title="2. User Accounts" delay={0.15}>
                        <p className="mb-4">If you create an account:</p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-gold">
                            <li>You are responsible for maintaining its security</li>
                            <li>You must provide accurate information</li>
                            <li>You are responsible for all activity under your account</li>
                        </ul>
                    </PolicySection>

                    <PolicySection title="3. App Features" delay={0.2}>
                        <p className="mb-4">Liftora may include:</p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-gold">
                            <li>App blocking tools to limit access to selected applications</li>
                            <li>AI-powered productivity and habit assistance</li>
                            <li>Streak tracking and habit systems</li>
                            <li>Rewards systems, gems, or leaderboards</li>
                        </ul>
                        <p className="mt-4">These features are provided &ldquo;as is&rdquo; and may change, be limited, or be removed at any time.</p>
                    </PolicySection>

                    <PolicySection title="4. App Blocker Disclaimer" delay={0.25}>
                        <p className="mb-4">The app blocker is intended as a productivity aid. We do not guarantee:</p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-gold">
                            <li>Complete restriction of access to blocked apps</li>
                            <li>That all distractions will be prevented</li>
                        </ul>
                        <p className="mt-4">Users remain responsible for their own device usage.</p>
                    </PolicySection>

                    <PolicySection title="5. AI Disclaimer" delay={0.3}>
                        <p className="mb-4">AI-generated content is provided for informational and motivational purposes only. We do not guarantee:</p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-gold">
                            <li>Accuracy of AI responses</li>
                            <li>Suitability for your specific situation</li>
                        </ul>
                        <p className="mt-4">AI features do not constitute professional, medical, or psychological advice.</p>
                    </PolicySection>

                    <PolicySection title="6. Advertisements" delay={0.35}>
                        <p className="mb-4">The app may display ads via third-party providers. We are not responsible for:</p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-gold">
                            <li>The content of ads</li>
                            <li>External links or services</li>
                        </ul>
                    </PolicySection>

                    <PolicySection title="7. Intellectual Property" delay={0.4}>
                        <p className="mb-4">All content, branding, and features of Liftora are owned by us. You may not:</p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-gold">
                            <li>Copy, modify, or distribute our content</li>
                            <li>Reverse engineer the app</li>
                        </ul>
                    </PolicySection>

                    <PolicySection title="8. Disclaimer" delay={0.45}>
                        <p className="mb-4">Liftora is a self-improvement tool, not a medical or psychological service. We do not guarantee:</p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-gold">
                            <li>Specific results</li>
                            <li>Habit success</li>
                            <li>Personal outcomes</li>
                        </ul>
                    </PolicySection>

                    <PolicySection title="9. Limitation of Liability" delay={0.5}>
                        <p className="mb-4">To the fullest extent permitted by law, we are not liable for:</p>
                        <ul className="list-disc pl-6 space-y-2 marker:text-gold">
                            <li>Loss of data</li>
                            <li>Loss of streaks or progress</li>
                            <li>Ineffectiveness of the app blocker</li>
                            <li>Outcomes from AI-generated suggestions</li>
                            <li>Any indirect or incidental damages</li>
                        </ul>
                    </PolicySection>

                    <PolicySection title="10. Termination" delay={0.55}>
                        <p>We may suspend or terminate access at any time if you violate these Terms or we discontinue the Service.</p>
                    </PolicySection>

                    <PolicySection title="11. Changes to Terms" delay={0.6}>
                        <p>We may update these Terms at any time. Continued use of the Service means you accept the updated Terms.</p>
                    </PolicySection>

                    <PolicySection title="12. Contact" delay={0.65}>
                        <p>
                            For questions about these Terms, email us at: <a href="mailto:support@liftora.org" className="text-gold hover:underline font-medium">support@liftora.org</a>
                        </p>
                    </PolicySection>
                </div>
            </div>
            <Footer />
        </main>
    );
}

function PolicySection({ title, children, delay }: { title: string, children: React.ReactNode, delay: number }) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.5 }}
            className="p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md hover:bg-white/[0.07] transition-colors"
        >
            <h2 className="text-2xl font-bold mb-4 text-foreground">{title}</h2>
            <div className="text-base md:text-lg">
                {children}
            </div>
        </motion.section>
    )
}
