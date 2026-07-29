"use client";

import Link from "next/link";
import Image from "next/image";
import { Instagram, Linkedin, Mail } from "lucide-react";
import { FaTiktok } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="bg-background border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="container px-4 md:px-6 mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2 group w-fit">
                            <Image src="/liftora-logo.svg" alt="Liftora" width={32} height={32} className="h-8 w-auto" />
                            <span className="text-xl font-bold tracking-tight text-foreground group-hover:text-gold transition-colors">Liftora</span>
                        </Link>
                        <p className="text-muted-foreground leading-relaxed text-sm max-w-xs">
                            Master your routine, reclaim your time, and build habits that stick. The all-in-one productivity suite for high performers.
                        </p>
                        <div className="flex items-center gap-4">
                            <SocialLink href="https://www.linkedin.com/company/110663432/admin/page-posts/published/" icon={Linkedin} />
                            <SocialLink href="https://www.tiktok.com/@liftora.og" icon={FaTiktok} />
                            <SocialLink href="https://www.instagram.com/liftora10?igsh=aTVhYjIxczluY203&utm_source=qr" icon={Instagram} />
                            <SocialLink href="mailto:support@liftora.org" icon={Mail} />
                        </div>
                    </div>

                    {/* Product Column */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-6">Product</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <FooterLink href="#features">Features</FooterLink>
                            <FooterLink href="#how-it-works">How It Works</FooterLink>
                            {/* Removed Pricing/Download if they don't map to specific pages yet, but keeping sections refs */}
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            {/* Only active pages */}
                            <FooterLink href="/contact">Contact</FooterLink>
                        </ul>
                    </div>

                    {/* Legal Column */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <FooterLink href="/privacy">Privacy Policy</FooterLink>
                            <FooterLink href="/terms">Terms of Service</FooterLink>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground/60">
                    <p>&copy; {new Date().getFullYear()} Liftora Inc. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <span>Designed for focus. Built for you.</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon: Icon }: { href: string; icon: any }) {
    return (
        <Link href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-gold/10 hover:text-gold transition-all duration-300 border border-transparent hover:border-gold/20">
            <Icon className="w-5 h-5" />
        </Link>
    );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
    return (
        <li>
            <Link href={href} className="hover:text-gold transition-colors duration-200">
                {children}
            </Link>
        </li>
    );
}
