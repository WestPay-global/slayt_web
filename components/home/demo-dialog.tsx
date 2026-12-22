"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useRef } from "react";

import { trackEvent } from "@/lib/analytics";
import { DEMO_VIDEO_NAME, DEMO_VIDEO_POSTER, DEMO_VIDEO_URL } from "@/lib/links";

const videoParams = { video_name: DEMO_VIDEO_NAME, player: "modal" };

/** The demo video, reporting video_demo_played / video_demo_completed once per opening. */
function DemoVideo() {
    // The dialog unmounts its content on close, so these reset per opening.
    const played = useRef(false);
    const completed = useRef(false);

    return (
        <video
            src={DEMO_VIDEO_URL}
            poster={DEMO_VIDEO_POSTER}
            autoPlay
            controls
            playsInline
            preload="auto"
            className="size-full bg-black"
            onPlaying={() => {
                if (played.current) return;
                played.current = true;
                trackEvent("video_demo_played", videoParams);
            }}
            onEnded={() => {
                if (completed.current) return;
                completed.current = true;
                trackEvent("video_demo_completed", videoParams);
            }}
        />
    );
}

/** "Watch the 20-second demo": the How Slayt Works video in a modal. */
export default function DemoDialog() {
    return (
        <DialogPrimitive.Root>
            <DialogPrimitive.Trigger asChild>
                <button
                    type="button"
                    className="group flex items-center gap-3 pt-4 text-[15px] font-semibold leading-[20px] text-ink-primary md:pt-6 md:text-[17px] md:leading-[22px]"
                >
                    <span className="relative flex size-10 items-center justify-center rounded-full bg-brand-teal transition-transform group-hover:scale-110 md:size-11">
                        <span className="absolute inset-0 rounded-full bg-brand-teal/50 motion-safe:animate-ping" />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/home/icon-play.svg" alt="" className="relative size-[18px]" />
                    </span>
                    Watch the 20-second demo
                </button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
                <DialogPrimitive.Content
                    aria-describedby={undefined}
                    className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-32px)] max-w-5xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl bg-brand-navy shadow-2xl outline-none data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
                >
                    <DialogPrimitive.Title className="sr-only">How Slayt works</DialogPrimitive.Title>
                    <div className="aspect-video">
                        <DemoVideo />
                    </div>
                    <DialogPrimitive.Close
                        aria-label="Close demo"
                        className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-white text-black shadow-xl transition-colors hover:bg-gray-100"
                    >
                        <X className="size-4" />
                    </DialogPrimitive.Close>
                </DialogPrimitive.Content>
            </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
    );
}
