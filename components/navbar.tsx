"use client";

import Link from "next/link";

import UtmLink from "@/components/analytics/utm-link";
import { useState } from "react";

import GetAppButton from "@/components/home/get-app-button";
import { LogoLockup, StoreBadges } from "@/components/home/primitives";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

// Absolute "/#…" hrefs so the section links also work from blog, assessment, etc.
export const sectionLinks = [
    { href: "/#features", label: "Features" },
    { href: "/#how-it-works", label: "How it works" },
    { href: "/#themes", label: "Themes" },
    { href: "/pricing", label: "Pricing" },
    { href: "/#faq", label: "FAQ" },
];

/**
 * Site nav. On the homepage it sits transparently on the navy hero
 * (`overlay`); on every other page it brings its own navy bar.
 */
export default function Navbar({ overlay = false }: { overlay?: boolean }) {
    const [open, setOpen] = useState(false);

    return (
        <header
            className={cn("fit-desktop relative z-40", !overlay && "rounded-b-[28px] bg-brand-navy md:rounded-b-[40px]")}
        >
            <nav className="mx-auto flex w-full max-w-[1248px] items-center justify-between px-6 pb-[18px] pt-[18px] xl:pt-6">
                <Link href="/" aria-label="Slayt home">
                    <LogoLockup />
                </Link>

                <ul className="hidden items-center gap-8 xl:flex">
                    {sectionLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className="text-[15px] font-medium leading-[20px] text-ink-on-dark transition-colors hover:text-white"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="hidden items-center gap-3 xl:flex">
                    <UtmLink
                        href="/assessment"
                        className="flex h-11 items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-white/30 bg-white/[0.06] px-5 text-[15px] font-semibold leading-[20px] text-white transition-colors hover:bg-white/[0.12]"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/home/icon-sparkles.svg" alt="" className="size-4" />
                        How responsible is your child?
                    </UtmLink>
                    <GetAppButton placement="header" className="h-11 bg-white px-5 text-[15px] text-brand-navy" />
                </div>

                <Sheet open={open} onOpenChange={setOpen}>
                    <SheetTrigger asChild>
                        <button
                            type="button"
                            aria-label="Open menu"
                            className="flex size-11 items-center justify-center rounded-full border border-white/[0.16] bg-white/[0.08] xl:hidden"
                        >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/home/icon-menu.svg" alt="" className="size-[22px]" />
                        </button>
                    </SheetTrigger>
                    <SheetContent
                        side="right"
                        className="flex w-[86%] flex-col gap-0 border-none bg-brand-navy p-6 text-white [&>button]:text-white [&>button]:opacity-90"
                    >
                        <SheetTitle className="sr-only">Menu</SheetTitle>
                        <LogoLockup />
                        <ul className="mt-10 flex flex-col">
                            {sectionLinks.map((link) => (
                                <li key={link.href}>
                                    <SheetClose asChild>
                                        <Link
                                            href={link.href}
                                            className="block border-b border-white/10 py-4 text-[18px] font-semibold text-white"
                                        >
                                            {link.label}
                                        </Link>
                                    </SheetClose>
                                </li>
                            ))}
                        </ul>
                        <SheetClose asChild>
                            <UtmLink
                                href="/assessment"
                                className="mt-8 flex items-center gap-2 self-start rounded-full border-[1.5px] border-white/30 bg-white/[0.06] py-2 pl-3 pr-[14px] text-[14px] font-semibold leading-[18px]"
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src="/home/icon-sparkles.svg" alt="" className="size-4" />
                                How responsible is your child?
                            </UtmLink>
                        </SheetClose>
                        <StoreBadges size="sm" placement="header" className="mt-auto pt-8" />
                    </SheetContent>
                </Sheet>
            </nav>
        </header>
    );
}
