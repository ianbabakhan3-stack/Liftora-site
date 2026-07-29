"use client";

import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen bg-background relative overflow-hidden pt-24">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-gold/5 rounded-full blur-[120px]" />
            </div>

            <div className="container px-4 md:px-6 mb-24 max-w-6xl mx-auto relative z-10">
                <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 md:gap-24 mb-24 pt-10">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex-1 text-center md:text-left"
                    >
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                            Privacy <span className="text-transparent bg-clip-text bg-gradient-gold">Policy</span>
                        </h1>
                        <p className="text-muted-foreground text-xl md:max-w-xl mx-auto md:mx-0">
                            Your privacy is our priority. Learn how we protect your data.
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
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-gold/20 rounded-full blur-[80px]" />

                            <motion.div
                                animate={{
                                    y: [0, -15, 0],
                                    rotate: [0, 5, 0, -5, 0]
                                }}
                                transition={{
                                    repeat: Infinity,
                                    duration: 10,
                                    ease: "easeInOut"
                                }}
                                whileHover={{ scale: 1.05 }}
                                className="w-full h-full relative z-10"
                            >
                                <Image
                                    src="/assets/privacy-visual.png"
                                    alt="Privacy Protection"
                                    fill
                                    className="object-contain drop-shadow-2xl"
                                    priority
                                />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                <div className="space-y-8 text-muted-foreground leading-relaxed">
                    <PolicySection title="1. Introduction" delay={0.1}>
                        <p>
                            Welcome to Liftora. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website or use our application and tell you about your privacy rights and how the law protects you.
                        </p>
                    </PolicySection>

                    <PolicySection title="2. Information We Collect" delay={0.2}>
                        <p className="mb-4">We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-4 ml-2 marker:text-gold">
                            <li><strong className="text-foreground">Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                            <li><strong className="text-foreground">Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
                            <li><strong className="text-foreground">Usage Data:</strong> includes information about how you use our website and applications.</li>
                            <li><strong className="text-foreground">Technical Data:</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform.</li>
                        </ul>
                    </PolicySection>

                    <PolicySection title="3. How We Use Your Data" delay={0.3}>
                        <p>
                            We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 mt-4 ml-2 marker:text-gold">
                            <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
                            <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                            <li>Where we need to comply with a legal or regulatory obligation.</li>
                        </ul>
                    </PolicySection>

                    <PolicySection title="4. Data Security" delay={0.4}>
                        <p>
                            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
                        </p>
                    </PolicySection>

                    <PolicySection title="5. Contact Us" delay={0.5}>
                        <p>
                            If you have any questions about this privacy policy or our privacy practices, please contact us at: <a href="mailto:support@liftora.org" className="text-gold hover:underline font-medium">support@liftora.org</a>
                        </p>
                    </PolicySection>
                </div>
            </div>
            <Footer />
        </main >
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
