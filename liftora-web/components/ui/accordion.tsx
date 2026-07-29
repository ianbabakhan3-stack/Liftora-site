"use client";

import * as React from "react";
// Removed unused import
// Writing a custom one is safer and faster.

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

const Accordion = ({ children, className, ...props }: any) => {
    // Simplified context for single open item
    const [openItem, setOpenItem] = React.useState<string | null>(null);

    return (
        <div className={cn("space-y-2", className)}>
            {React.Children.map(children, (child) => {
                if (React.isValidElement(child)) {
                    return React.cloneElement(child, { openItem, setOpenItem } as any);
                }
                return child;
            })}
        </div>
    );
};

const AccordionItem = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & { value: string, openItem?: string, setOpenItem?: (v: string | null) => void }
>(({ className, value, openItem, setOpenItem, children, ...props }, ref) => {
    const isOpen = openItem === value;

    return (
        <div ref={ref} className={cn("border-b", className)} {...props}>
            {React.Children.map(children, (child) => {
                if (React.isValidElement(child)) {
                    return React.cloneElement(child, { isOpen, onToggle: () => setOpenItem && setOpenItem(isOpen ? null : value) } as any);
                }
                return child;
            })}
        </div>
    );
});
AccordionItem.displayName = "AccordionItem";

const AccordionTrigger = React.forwardRef<
    HTMLButtonElement,
    React.ButtonHTMLAttributes<HTMLButtonElement> & { isOpen?: boolean, onToggle?: () => void }
>(({ className, children, isOpen, onToggle, ...props }, ref) => (
    <div className="flex">
        <button
            ref={ref}
            onClick={onToggle}
            className={cn(
                "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
                className
            )}
            {...props}
        >
            {children}
            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
        </button>
    </div>
));
AccordionTrigger.displayName = "AccordionTrigger";

const AccordionContent = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement> & { isOpen?: boolean }
>(({ className, children, isOpen, ...props }, ref) => (
    <AnimatePresence initial={false}>
        {isOpen && (
            <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden"
            >
                <div ref={ref} className={cn("pb-4 pt-0", className)} {...props}>
                    {children}
                </div>
            </motion.div>
        )}
    </AnimatePresence>
));
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
