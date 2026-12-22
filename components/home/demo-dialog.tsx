"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";

import { trackEvent } from "@/lib/analytics";
import { DEMO_VIDEO_NAME, DEMO_VIDEO_URL } from "@/lib/links";

/* Minimal typing for the bits of the YouTube IFrame API used here. */
type YTPlayer = { destroy: () => void };
type YTNamespace = {
    Player: new (
        el: HTMLIFrameElement,
        opts: { events: { onStateChange: (e: { data: number }) => void } },
    ) => YTPlayer;
    PlayerState: { PLAYING: number; ENDED: number };
};
declare global {
    interface Window {
        YT?: YTNamespace;
        onYouTubeIframeAPIReady?: () => void;
    }
}

let ytApi: Promise<YTNamespace> | null = null;
function loadYouTubeApi(): Promise<YTNamespace> {
    if (window.YT?.Player) return Promise.resolve(window.YT);
    if (!ytApi) {
        ytApi = new Promise((resolve) => {
            const previous = window.onYouTubeIframeAPIReady;
            window.onYouTubeIframeAPIReady = () => {
                previous?.();
                resolve(window.YT!);
            };
            const script = document.createElement("script");
            script.src = "https://www.youtube.com/iframe_api";
            script.async = true;
            document.head.appendChild(script);
        });
    }
    return ytApi;
}

const videoParams = { video_name: DEMO_VIDEO_NAME, player: "modal" };

/** The YouTube embed, reporting video_demo_played / video_demo_completed once per opening. */
function DemoVideo() {
    const frameRef = useRef<HTMLIFrameElement>(null);

    useEffect(() => {
        let player: YTPlayer | null = null;
        let cancelled = false;
        let played = false;
        let completed = false;

        loadYouTubeApi().then((YT) => {
            if (cancelled || !frameRef.current) return;
            player = new YT.Player(frameRef.current, {
                events: {
                    onStateChange: ({ data }) => {
                        if (data === YT.PlayerState.PLAYING && !played) {
                            played = true;
                            trackEvent("video_demo_played", videoParams);
                        } else if (data === YT.PlayerState.ENDED && !completed) {
                            completed = true;
                            trackEvent("video_demo_completed", videoParams);
                        }
                    },
                },
            });
        });

        return () => {
            cancelled = true;
            player?.destroy();
        };
    }, []);

    return (
        <iframe
            ref={frameRef}
            src={DEMO_VIDEO_URL}
            title="Slayt Demo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="size-full"
        />
    );
}

/** "Watch the 30-second demo": the product video in a modal, as on the previous site. */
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
                    Watch the 30-second demo
                </button>
            </DialogPrimitive.Trigger>
            <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
                <DialogPrimitive.Content
                    aria-describedby={undefined}
                    className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-32px)] max-w-5xl -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl bg-brand-navy shadow-2xl outline-none data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
                >
                    <DialogPrimitive.Title className="sr-only">Slayt demo</DialogPrimitive.Title>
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
