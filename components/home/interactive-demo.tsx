"use client";

import { useEffect, useRef } from "react";

import { SectionTitle } from "./primitives";

export default function InteractiveDemo() {
    const frameRef = useRef<HTMLIFrameElement>(null);

    useEffect(() => {
        const frame = frameRef.current;
        if (!frame) return;

        const demoOrigin = new URL(frame.src).origin;
        const allowedOrigins = new Set(["https://theslayt.com", "https://www.theslayt.com", demoOrigin]);

        const resize = (event: MessageEvent) => {
            const { data, origin, source } = event;
            if (source !== frame.contentWindow || !allowedOrigins.has(origin)) return;
            if (data?.type !== "slayt-demo-height") return;

            const { height } = data;
            if (typeof height === "number" && Number.isFinite(height) && height > 0) {
                frame.style.height = `${Math.ceil(height)}px`;
            }
        };

        window.addEventListener("message", resize);
        // The lazy iframe may finish loading before the homepage hydrates.
        frame.contentWindow?.postMessage({ type: "slayt-demo-request-height" }, demoOrigin);

        return () => window.removeEventListener("message", resize);
    }, []);

    return (
        <section id="interactive-demo" aria-label="Try Slayt" className="scroll-mt-6 px-4 py-6 md:px-6">
            <div className="mx-auto max-w-[1200px]">
                <SectionTitle className="mb-4 text-center md:mb-6">Try Slayt</SectionTitle>
                <iframe
                    ref={frameRef}
                    id="slayt-demo"
                    src="/demo/slayt-demo.html?embed=1"
                    title="Try Slayt: interactive demo"
                    loading="lazy"
                    className="block h-[1250px] w-full rounded-[28px] border-0 bg-surface-page min-[900px]:h-[1080px] md:rounded-[36px]"
                />
            </div>
        </section>
    );
}
