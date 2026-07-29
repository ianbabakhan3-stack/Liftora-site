"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "Is Liftora free to use?",
        answer: "Yes, Liftora offers a robust free tier that includes habit tracking, basic task management, and limited AI generations. We also offer a Premium plan for unlimited AI access, advanced statistics, and cloud backup."
    },
    {
        question: "How does the AI Routine Generator work?",
        answer: "Our AI analyzes your input goals, preferred working hours, and energy levels to construct a balanced schedule. It learns from your feedback to optimize future routines."
    },
    {
        question: "Can I use Liftora on multiple devices?",
        answer: "Absolutely. Liftora syncs in real-time between iOS, Android, and Web versions, so your tasks and streaks are always up to date."
    },
    {
        question: "What makes the App Blocker unique?",
        answer: "Unlike standard screen time tools, Liftora's blocker is integrated with your goals. It knows when you should be working and can automatically block distractions during scheduled deep work sessions."
    },
    {
        question: "Is my data private?",
        answer: "Privacy is our priority. Your data is encrypted in transit and at rest. We do not sell your personal data to third parties."
    }
];

export default function FAQ() {
    return (
        <section className="py-24 bg-zinc-950/30">
            <div className="container px-4 md:px-6 mx-auto max-w-3xl">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
                    Frequently <span className="text-gold">Asked</span>
                </h2>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border border-white/5 rounded-lg px-2 bg-background/50 data-[state=open]:border-gold/30 transition-all duration-300">
                            <AccordionTrigger className="text-lg font-medium px-4 hover:no-underline hover:text-gold transition-colors">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground px-4 text-base leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
