"use client";

import { useEffect, useState, type ReactNode } from "react";

import {
    playStoreUrl,
    trackStoreBadgeClick,
    type BadgePlacement,
    type StorePlatform,
} from "@/lib/analytics";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/links";

/**
 * App Store / Google Play link that fires store_badge_click. The Play link
 * also carries the visitor's UTMs in &referrer= (set after mount, when
 * sessionStorage is readable).
 */
export default function StoreLink({
    platform,
    placement,
    className,
    children,
    "aria-label": ariaLabel,
}: {
    platform: StorePlatform;
    placement: BadgePlacement;
    className?: string;
    children: ReactNode;
    "aria-label"?: string;
}) {
    const [href, setHref] = useState(platform === "ios" ? APP_STORE_URL : PLAY_STORE_URL);

    useEffect(() => {
        if (platform === "android") setHref(playStoreUrl());
    }, [platform]);

    const track = () => trackStoreBadgeClick(platform, placement);

    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            className={className}
            onClick={track}
            // Middle-click opens a tab without a click event.
            onAuxClick={(e) => e.button === 1 && track()}
        >
            {children}
        </a>
    );
}
