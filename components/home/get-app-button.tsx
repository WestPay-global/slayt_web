"use client";

import type { MouseEvent, ReactNode } from "react";

import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { playStoreUrl, trackStoreBadgeClick, type BadgePlacement } from "@/lib/analytics";
import { APP_STORE_URL } from "@/lib/links";
import { cn } from "@/lib/utils";
import { StoreBadges } from "./primitives";

/**
 * "Get the app": on a phone it goes straight to that platform's store;
 * anywhere else it opens a small chooser with both store badges.
 */
export default function GetAppButton({
    className,
    children = "Get the app",
    side = "bottom",
    placement,
    popoverTitle = "Free on iOS & Android",
}: {
    placement: BadgePlacement;
    className?: string;
    children?: ReactNode;
    side?: "top" | "bottom";
    /** Heading of the desktop store chooser. */
    popoverTitle?: string;
}) {
    const handleClick = (e: MouseEvent) => {
        const ua = navigator.userAgent;
        const platform = /iPhone|iPad|iPod/i.test(ua) ? "ios" : /Android/i.test(ua) ? "android" : null;
        if (platform) {
            // Skip the chooser on phones.
            e.preventDefault();
            trackStoreBadgeClick(platform, placement);
            const store = platform === "ios" ? APP_STORE_URL : playStoreUrl();
            // Brief pause so the tracking requests are on their way before the page unloads.
            setTimeout(() => {
                window.location.href = store;
            }, 150);
        }
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    onClick={handleClick}
                    className={cn(
                        "flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-[22px] text-[15px] font-semibold leading-[20px] transition-opacity hover:opacity-90",
                        className,
                    )}
                >
                    {children}
                </button>
            </PopoverTrigger>
            <PopoverContent
                side={side}
                align="end"
                sideOffset={10}
                className="w-auto rounded-[22px] border-line-subtle bg-white p-4 shadow-[0_18px_40px_#0b2e4e2e]"
            >
                <p className="mb-3 text-[14px] font-semibold leading-[18px] text-ink-primary">
                    {popoverTitle}
                </p>
                <StoreBadges size="sm" placement={placement} className="flex-nowrap" />
            </PopoverContent>
        </Popover>
    );
}
