"use client";


import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import Image from "next/image";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background relative overflow-hidden pt-24">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[150px]" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-crimson/5 rounded-full blur-[150px]" />
            </div>

            <div className="container px-4 md:px-6 mb-24 max-w-6xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
                    <motion.div
                        className="flex-1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold mb-6">
                            Get in <span className="text-transparent bg-clip-text bg-gradient-gold">Touch</span>
                        </h1>
                        <p className="text-muted-foreground text-lg leading-relaxed max-w-xl">
                            Have questions about Liftora? We’re here to help. Reach out to our team and we’ll get back to you as soon as possible.
                        </p>
                    </motion.div>

                    <motion.div
                        className="flex-1 flex justify-center"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="relative w-64 h-64 md:w-80 md:h-80">
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            >
                                <Image
                                    src="/assets/contact-visual.png"
                                    alt="Contact Liftora"
                                    width={500}
                                    height={500}
                                    className="object-contain drop-shadow-2xl"
                                />
                            </motion.div>
                        </div>
                    </motion.div>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="space-y-8"
                    >
                        <div className="p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md space-y-8 hover:border-gold/20 transition-colors duration-300">
                            <h3 className="text-2xl font-bold">Contact Information</h3>
                            <div className="space-y-6">
                                <ContactItem icon={Mail} title="Email" value="support@liftora.app" color="text-gold" />
                                <ContactItem icon={MapPin} title="Office" value="123 Innovation Drive, Tech City" color="text-crimson" />
                                <ContactItem icon={Phone} title="Phone" value="+1 (555) 123-4567" color="text-blue-400" />
                            </div>
                        </div>

                        <div className="p-8 rounded-2xl border border-gold/10 bg-gradient-to-br from-gold/5 to-transparent">
                            <h3 className="text-lg font-semibold mb-2 text-gold">Support Hours</h3>
                            <p className="text-muted-foreground leading-relaxed">
                                Our dedicated support team is available Monday through Friday, 9:00 AM to 5:00 PM EST.
                            </p>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md"
                    >
                        <form className="space-y-6">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label htmlFor="first-name" className="text-sm font-medium ml-1">First name</label>
                                    <Input id="first-name" placeholder="John" className="bg-black/20 border-white/10 focus:border-gold/50 focus:ring-gold/20 transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="last-name" className="text-sm font-medium ml-1">Last name</label>
                                    <Input id="last-name" placeholder="Doe" className="bg-black/20 border-white/10 focus:border-gold/50 focus:ring-gold/20 transition-all" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium ml-1">Email</label>
                                <Input id="email" type="email" placeholder="john@example.com" className="bg-black/20 border-white/10 focus:border-gold/50 focus:ring-gold/20 transition-all" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium ml-1">Message</label>
                                <Textarea id="message" placeholder="How can we help you?" className="min-h-[150px] bg-black/20 border-white/10 focus:border-gold/50 focus:ring-gold/20 transition-all resize-none" />
                            </div>
                            <Button type="submit" variant="gold" className="w-full shadow-lg shadow-gold/10 hover:shadow-gold/20 transition-all">
                                Send Message
                            </Button>
                        </form>
                    </motion.div>
                </div>
            </div>
            <Footer />
        </main>
    );
}

function ContactItem({ icon: Icon, title, value, color }: { icon: any, title: string, value: string, color: string }) {
    return (
        <div className="flex items-start gap-4 group">
            <div className={`p-3 rounded-xl bg-white/5 border border-white/5 group-hover:bg-white/10 transition-colors ${color}`}>
                <Icon className="h-5 w-5" />
            </div>
            <div>
                <h4 className="font-medium text-foreground mb-1">{title}</h4>
                <p className="text-muted-foreground text-sm">{value}</p>
            </div>
        </div>
    )
}
