import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/lib/utils";
import StoreLink from "@/components/analytics/store-link";
import type { BadgePlacement } from "@/lib/analytics";

/** Handwritten Smooch flourish inside an SF Pro headline ("person", "familiar"…). */
export function Script({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <span
            className={cn(
                "ml-[0.1em] mr-[0.04em] inline-block font-smooch text-[1.55em] font-normal tracking-normal",
                className,
            )}
        >
            {children}
        </span>
    );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
    return (
        <p
            className={cn(
                "text-[13px] font-bold uppercase leading-[18px] tracking-[0.12em] text-brand-blue md:text-[14px]",
                className,
            )}
        >
            {children}
        </p>
    );
}

/** Section headline: 44/52 on desktop, 32/38 on mobile. */
export function SectionTitle({
    children,
    className,
    as: Tag = "h2",
}: {
    children: ReactNode;
    className?: string;
    as?: "h1" | "h2";
}) {
    return (
        <Tag
            className={cn(
                "text-[32px] font-[860] leading-[38px] tracking-[-0.03em] text-ink-primary md:text-[44px] md:leading-[52px]",
                className,
            )}
        >
            {children}
        </Tag>
    );
}

export function LogoLockup({ className }: { className?: string }) {
    return (
        <span className={cn("flex items-center gap-2", className)}>
            <Image
                src="/home/logo-mark.png"
                alt=""
                width={27}
                height={30}
                className="h-[30px] w-[27px] object-contain"
                priority
            />
            <span
                className="text-[27px] font-bold leading-[32px] tracking-[-0.02em] text-brand-blue"
                style={{ fontFamily: '"SF Pro Rounded", ui-rounded, -apple-system, system-ui, sans-serif' }}
            >
                slayt
            </span>
        </span>
    );
}

type BadgeSize = "lg" | "sm";

const badgeStyles: Record<
    BadgeSize,
    { box: string; top: string; bottom: string; apple: string; google: string; sfx: string }
> = {
    lg: {
        box: "h-[48px] gap-[9px] rounded-[12px] pl-4 pr-5",
        top: "text-[10px] leading-[12px]",
        bottom: "text-[19px] leading-[22px] tracking-[-0.01em]",
        apple: "size-[22px]",
        google: "h-[24px] w-[22px]",
        sfx: "",
    },
    sm: {
        box: "h-[42px] gap-[8px] rounded-[10px] pl-3 pr-[14px]",
        top: "text-[9px] leading-[10px]",
        bottom: "text-[16px] leading-[19px] tracking-[-0.01em]",
        apple: "size-[21px]",
        google: "h-[23px] w-[21px]",
        sfx: "-sm",
    },
};

export function StoreBadges({
    size = "lg",
    placement,
    className,
}: {
    size?: BadgeSize;
    placement: BadgePlacement;
    className?: string;
}) {
    const s = badgeStyles[size];
    const box = cn(
        "flex shrink-0 items-center border border-[#a6a6a6] bg-black text-white transition-transform hover:-translate-y-0.5",
        s.box,
    );
    return (
        <div className={cn("flex flex-wrap gap-[10px] md:gap-[14px]", className)}>
            <StoreLink
                platform="ios"
                placement={placement}
                aria-label="Download on the App Store"
                className={box}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/home/logo-apple${s.sfx}.svg`} alt="" className={s.apple} />
                <span className="flex flex-col whitespace-nowrap">
                    <span className={cn("font-medium", s.top)}>Download on the</span>
                    <span className={cn("font-semibold", s.bottom)}>App Store</span>
                </span>
            </StoreLink>
            <StoreLink
                platform="android"
                placement={placement}
                aria-label="Get it on Google Play"
                className={box}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/home/logo-google-play${s.sfx}.svg`} alt="" className={s.google} />
                <span className="flex flex-col whitespace-nowrap">
                    <span className={cn("font-medium tracking-[0.06em]", s.top)}>GET IT ON</span>
                    <span className={cn("font-semibold", s.bottom)}>Google Play</span>
                </span>
            </StoreLink>
        </div>
    );
}

const checkIcons = {
    dark: "/home/icon-check-circle.svg",
    light: "/home/icon-check-circle-blue.svg",
    white: "/home/icon-check-circle-white.svg",
};

export function CheckItem({
    tone = "dark",
    children,
    className,
}: {
    tone?: keyof typeof checkIcons;
    children: ReactNode;
    className?: string;
}) {
    return (
        <span
            className={cn(
                "flex items-center gap-2 whitespace-nowrap text-[14px] font-medium leading-[20px]",
                tone === "dark" && "text-ink-on-dark",
                tone === "light" && "text-ink-secondary",
                tone === "white" && "text-white",
                className,
            )}
        >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={checkIcons[tone]} alt="" width={16} height={16} className="size-4 shrink-0" />
            {children}
        </span>
    );
}

type PhoneSize = "s" | "m" | "l";

const phoneSizes: Record<PhoneSize, { frame: string; screen: string; w: number; h: number }> = {
    s: { frame: "rounded-[29px] p-[5px]", screen: "rounded-[24px]", w: 170, h: 378 },
    m: { frame: "rounded-[38px] p-[6px]", screen: "rounded-[32px]", w: 228, h: 507 },
    l: { frame: "rounded-[46px] p-[7px]", screen: "rounded-[39px]", w: 286, h: 636 },
};

/** Device frame around a real app screenshot (Web/Phone mockup). */
export function Phone({
    src,
    alt,
    size = "s",
    className,
    style,
    priority,
}: {
    src: string;
    alt: string;
    size?: PhoneSize;
    className?: string;
    style?: CSSProperties;
    priority?: boolean;
}) {
    const p = phoneSizes[size];
    return (
        <div
            className={cn(
                "border-[1.5px] border-[#3a4250] bg-[#0d1117] [filter:drop-shadow(0_8px_10px_#0b2e4e2e)_drop-shadow(0_40px_40px_#0b2e4e47)]",
                p.frame,
                className,
            )}
            style={style}
        >
            <Image
                src={src}
                alt={alt}
                width={p.w}
                height={p.h}
                sizes={`${p.w}px`}
                priority={priority}
                loading={priority ? "eager" : undefined}
                className={cn("block object-cover", p.screen)}
                style={{ width: p.w, height: p.h }}
            />
        </div>
    );
}

/**
 * Blurred colour glow exported from Figma. The SVG is larger than the
 * glow's box so the blur can bleed; `bleed` is that overhang in percent.
 */
export function Glow({ src, bleed, className }: { src: string; bleed: number; className?: string }) {
    return (
        <div aria-hidden className={cn("pointer-events-none absolute", className)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={src}
                alt=""
                className="absolute block max-w-none"
                style={{ inset: `-${bleed}%`, width: `${100 + 2 * bleed}%`, height: `${100 + 2 * bleed}%` }}
            />
        </div>
    );
}

export function Ring({ src, className }: { src: string; className?: string }) {
    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            aria-hidden
            src={src}
            alt=""
            className={cn("pointer-events-none absolute max-w-none", className)}
        />
    );
}
