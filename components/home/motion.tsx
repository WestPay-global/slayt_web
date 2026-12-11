"use client";

import { MotionConfig, motion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Honours the OS "reduce motion" setting for every animation below it:
 * slides and bounces are dropped, only the fades remain.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

type From = "up" | "left" | "right" | "scale";

const offsets: Record<From, { x?: number; y?: number; scale?: number }> = {
    up: { y: 32 },
    left: { x: -40 },
    right: { x: 40 },
    scale: { scale: 0.9 },
};

/**
 * Fades + slides its content in the first time it scrolls into view.
 * Pass positioning classes (e.g. "absolute left-4") via `className`: the
 * wrapper is transformed while animating, so it must be the positioned box
 * itself rather than a parent of one.
 */
export function Reveal({
    children,
    className,
    delay = 0,
    from = "up",
    as = "div",
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    from?: From;
    as?: "div" | "li" | "span";
}) {
    const Comp = motion[as];
    return (
        <Comp
            className={className}
            initial={{ opacity: 0, ...offsets[from] }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
        >
            {children}
        </Comp>
    );
}

/** The hero's "person": each letter hops in turn, on a loop (as on the previous site). */
export function BouncingWord({ text, className }: { text: string; className?: string }) {
    return (
        <span className={cn("inline-block whitespace-nowrap", className)}>
            {text.split("").map((char, i) => (
                <motion.span
                    key={i}
                    className="inline-block"
                    animate={{ y: ["0em", "-0.12em", "0em"] }}
                    transition={{
                        duration: 0.6,
                        repeat: Infinity,
                        repeatDelay: 2,
                        delay: 0.8 + i * 0.06,
                        ease: "easeInOut",
                    }}
                >
                    {char}
                </motion.span>
            ))}
        </span>
    );
}
