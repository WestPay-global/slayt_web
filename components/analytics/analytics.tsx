"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { getUtms, initAnalytics, trackPageView } from "@/lib/analytics";

/** Boots gtag + Meta Pixel, captures UTMs, and fires a Meta PageView on each route. */
export default function Analytics() {
    const pathname = usePathname();
    const lastTracked = useRef<string | null>(null);

    useEffect(() => {
        initAnalytics();
        getUtms();
        // Guard against React strict-mode double effects.
        if (lastTracked.current === pathname) return;
        lastTracked.current = pathname;
        trackPageView();
    }, [pathname]);

    return null;
}
