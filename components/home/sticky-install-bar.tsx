"use client";

import { useEffect, useState } from "react";

import GetAppButton from "./get-app-button";

/** Mobile-only install bar pinned to the bottom once the hero is scrolled past. */
export default function StickyInstallBar() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 700);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <>
            <div
                className={`fixed inset-x-4 bottom-[max(16px,env(safe-area-inset-bottom))] z-30 flex items-center justify-between rounded-[22px] bg-white py-2 pl-4 pr-2 shadow-[0_12px_36px_#0b2e4e47] transition-all duration-300 md:hidden ${
                    visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
                }`}
            >
                <span className="flex flex-col">
                    <span className="text-[15px] font-bold leading-[19px] text-ink-primary">
                        Free on iOS &amp; Android
                    </span>
                    <span className="text-[13px] leading-[17px] text-ink-muted">No credit card</span>
                </span>
                <GetAppButton side="top" placement="sticky_bar" className="bg-brand-blue text-white" />
            </div>
            {/* Room under the footer so the bar never covers it */}
            <div aria-hidden className="h-24 bg-brand-navy-deep md:hidden" />
        </>
    );
}
