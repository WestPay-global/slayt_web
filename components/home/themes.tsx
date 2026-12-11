"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { Reveal } from "./motion";
import { Eyebrow, Glow, Phone, Script, SectionTitle } from "./primitives";

const themes = [
    { key: "garden", name: "Garden", tag: "Grow and bloom", ring: "border-[#7ed957]" },
    { key: "knight", name: "Knight", tag: "Brave quests", ring: "border-[#f5b942]" },
    { key: "ninja", name: "Ninja", tag: "Secret missions", ring: "border-[#ff6b5a]" },
    { key: "space", name: "Space", tag: "Explore the stars", ring: "border-[#8e7cff]" },
];

export default function Themes() {
    const scroller = useRef<HTMLUListElement>(null);
    const [active, setActive] = useState(0);

    // Mobile carousel dots: track which card is closest to the left edge.
    const onScroll = () => {
        const el = scroller.current;
        if (!el) return;
        const card = el.firstElementChild as HTMLElement | null;
        if (!card) return;
        setActive(Math.round(el.scrollLeft / (card.offsetWidth + 16)));
    };

    return (
        <section id="themes" className="scroll-mt-6 p-3 md:p-6">
            <div className="relative mx-auto w-full max-w-[1392px] overflow-hidden rounded-[36px] bg-brand-navy pb-12 pt-14 md:rounded-[56px] md:pb-20 md:pt-20">
                <Glow
                    src="/home/themes-glow-blue.svg"
                    bleed={28.57}
                    className="right-[-168px] top-[-200px] size-[700px]"
                />
                <Glow
                    src="/home/themes-glow-teal.svg"
                    bleed={33.33}
                    className="left-[-200px] top-[520px] size-[600px]"
                />

                <Reveal className="relative mx-auto flex max-w-[900px] flex-col items-center gap-4 px-6 text-center">
                    <Eyebrow className="text-brand-teal">Kids’ themes</Eyebrow>
                    <SectionTitle className="text-white">
                        Four <Script className="text-brand-teal">worlds</Script>. One routine.
                    </SectionTitle>
                    <p className="max-w-[600px] text-[16px] leading-[24px] text-ink-on-dark md:text-[18px] md:leading-[27px]">
                        Each child picks the world that fits them. Same tasks and points, their own adventure.
                    </p>
                    <span className="flex items-center gap-2 rounded-full border border-brand-teal/40 bg-brand-teal/[0.14] px-4 py-2 text-[14px] font-semibold leading-[18px] text-brand-teal">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/home/icon-users.svg" alt="" className="size-4" />
                        For kids aged 4–18
                    </span>
                </Reveal>

                <ul
                    ref={scroller}
                    onScroll={onScroll}
                    className="relative mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mt-14 lg:mx-auto lg:grid lg:max-w-[1200px] lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden"
                >
                    {themes.map((t, i) => (
                        <Reveal
                            as="li"
                            key={t.key}
                            delay={i * 0.12}
                            className="group relative h-[530px] w-[282px] shrink-0 snap-start overflow-hidden rounded-[32px] border border-white/[0.12] bg-white/[0.06] transition-colors hover:bg-white/[0.09] lg:w-auto"
                        >
                            <Glow
                                src={`/home/theme-${t.key}-glow.svg`}
                                bleed={40.91}
                                className="left-1/2 top-[270px] size-[220px] -translate-x-1/2"
                            />
                            <div className="relative flex items-center gap-[14px] p-5">
                                <span
                                    className={`relative size-14 shrink-0 overflow-hidden rounded-full border-[3px] bg-white ${t.ring}`}
                                >
                                    <Image
                                        src={`/home/theme-${t.key}-art.png`}
                                        alt=""
                                        width={64}
                                        height={64}
                                        className="absolute left-[-3px] top-[-3px] size-14 max-w-none object-cover"
                                    />
                                </span>
                                <span className="flex flex-col gap-[2px]">
                                    <span className="text-[20px] font-bold leading-[24px] tracking-[-0.01em] text-white">
                                        {t.name}
                                    </span>
                                    <span className="text-[14px] leading-[18px] text-ink-on-dark">
                                        {t.tag}
                                    </span>
                                </span>
                            </div>
                            <Phone
                                src={`/home/theme-${t.key}-screen.png`}
                                alt={`${t.name} theme profile screen`}
                                className="absolute left-1/2 top-[108px] -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-2"
                            />
                        </Reveal>
                    ))}
                </ul>

                <div className="mt-6 flex justify-center gap-2 lg:hidden" aria-hidden>
                    {themes.map((t, i) => (
                        <span
                            key={t.key}
                            className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-brand-teal" : "w-2 bg-white/30"}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
