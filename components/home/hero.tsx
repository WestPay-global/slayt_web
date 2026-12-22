import Image from "next/image";
import UtmLink from "@/components/analytics/utm-link";

import Navbar from "@/components/navbar";
import { BouncingWord, Reveal } from "./motion";
import { CheckItem, Glow, Phone, Ring, Script, StoreBadges } from "./primitives";

const floatCard = "flex items-center bg-white shadow-[0_18px_40px_#0b2e4e2e]";

function FloatStreak() {
    return (
        <div className={`${floatCard} gap-2 rounded-full py-[10px] pl-3 pr-4 motion-safe:animate-float`}>
            <Image
                src="/home/flame.png"
                alt=""
                width={26}
                height={30}
                className="h-[30px] w-[26px] object-contain"
            />
            <span className="whitespace-nowrap text-[15px] font-semibold leading-[18px] text-ink-primary">
                5-day streak
            </span>
        </div>
    );
}

function FloatReward({ compact }: { compact?: boolean }) {
    return (
        <div
            className={`${floatCard} motion-safe:animate-float [animation-delay:-1.3s] ${
                compact
                    ? "gap-2 rounded-2xl py-[10px] pl-[10px] pr-[14px]"
                    : "gap-3 rounded-[20px] py-[14px] pl-4 pr-5"
            }`}
        >
            <Image
                src="/home/popcorn.png"
                alt=""
                width={44}
                height={44}
                className={compact ? "size-8 object-contain" : "size-11 object-contain"}
            />
            <span className="flex flex-col whitespace-nowrap">
                <span
                    className={`font-medium text-ink-muted ${compact ? "text-[11px] leading-[14px]" : "text-[13px] leading-[16px]"}`}
                >
                    Reward unlocked
                </span>
                <span
                    className={`font-bold text-ink-primary ${compact ? "text-[15px] leading-[18px]" : "text-[18px] leading-[22px]"}`}
                >
                    Movie night
                </span>
            </span>
        </div>
    );
}

function FloatApproved({ compact }: { compact?: boolean }) {
    return (
        <div
            className={`${floatCard} motion-safe:animate-float [animation-delay:-2.6s] ${
                compact
                    ? "gap-[10px] rounded-2xl py-[10px] pl-3 pr-[14px]"
                    : "gap-3 rounded-[20px] py-[14px] pl-4 pr-5"
            }`}
        >
            <span
                className={`flex items-center justify-center rounded-full bg-brand-teal ${compact ? "size-8" : "size-10"}`}
            >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/icon-check.svg" alt="" className={compact ? "size-[18px]" : "size-[22px]"} />
            </span>
            <span className="flex flex-col whitespace-nowrap">
                <span
                    className={`font-semibold text-ink-primary ${compact ? "text-[14px] leading-[18px]" : "text-[16px] leading-[20px]"}`}
                >
                    Make your bed
                </span>
                <span
                    className={`font-medium text-brand-blue ${compact ? "text-[12px] leading-[16px]" : "text-[14px] leading-[18px]"}`}
                >
                    Approved · +10 pts
                </span>
            </span>
        </div>
    );
}

export default function Hero() {
    return (
        <section className="relative overflow-hidden rounded-b-[36px] bg-brand-navy xl:rounded-b-[56px]">
            {/* Background glows + rings, positioned from the 1440 frame's centre */}
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
                <div className="absolute left-1/2 top-0 h-full w-[1440px] -translate-x-1/2">
                    <Glow
                        src="/home/glow-blue.svg"
                        bleed={24.44}
                        className="left-[700px] top-[-260px] size-[900px]"
                    />
                    <Glow
                        src="/home/glow-teal.svg"
                        bleed={32.26}
                        className="left-[1000px] top-[420px] size-[620px]"
                    />
                    <Glow
                        src="/home/glow-blue-low.svg"
                        bleed={31.25}
                        className="left-[-260px] top-[560px] size-[640px]"
                    />
                    <Ring src="/home/ring.svg" className="left-[760px] top-[60px] size-[620px]" />
                    <Ring src="/home/ring-inner.svg" className="left-[845px] top-[145px] size-[450px]" />
                </div>
            </div>
            <div aria-hidden className="pointer-events-none absolute inset-0 xl:hidden">
                <Glow
                    src="/home/feature-glow.svg"
                    bleed={30.77}
                    className="right-[-250px] top-[-160px] size-[520px]"
                />
            </div>

            <div className="relative">
                <Navbar overlay />
            </div>

            <div className="relative mx-auto w-full max-w-[1248px] px-6 xl:h-[690px]">
                <div className="relative z-10 flex flex-col gap-5 pt-[14px] motion-safe:animate-hero-rise md:gap-6 xl:w-[560px] xl:pt-[70px]">
                    {/* Mobile/tablet: the assessment entry point lives under the nav */}
                    <UtmLink
                        href="/assessment"
                        className="flex items-center gap-2 self-start rounded-full border-[1.5px] border-white/30 bg-white/[0.06] py-2 pl-3 pr-[14px] text-[14px] font-semibold leading-[18px] text-white xl:hidden"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/home/icon-sparkles.svg" alt="" className="size-4" />
                        How responsible is your child?
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/home/icon-arrow-white.svg" alt="" className="size-4" />
                    </UtmLink>

                    <span className="hidden items-center gap-[10px] self-start rounded-full border border-white/[0.16] bg-white/[0.08] py-[6px] pl-3 pr-[14px] text-[13px] font-semibold leading-[18px] tracking-[0.01em] text-white xl:flex">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/home/dot.svg" alt="" className="size-2" />
                        Now on iOS &amp; Android
                    </span>

                    <h1 className="max-w-[560px] text-[40px] font-[860] leading-[46px] tracking-[-0.03em] text-white md:text-[52px] md:leading-[60px] xl:text-[60px] xl:leading-[68px]">
                        Help your child grow into the{" "}
                        <Script className="text-[1.68em] text-brand-teal">
                            <BouncingWord text="person" />
                        </Script>{" "}
                        they’re becoming.
                    </h1>

                    <p className="max-w-[480px] text-[17px] leading-[26px] text-ink-on-dark md:text-[19px] md:leading-[29px]">
                        Assign tasks once. Kids earn points. You stay in control.
                    </p>

                    <div className="flex flex-col gap-[14px]">
                        <StoreBadges size="sm" placement="hero" className="md:hidden" />
                        <StoreBadges size="lg" placement="hero" className="hidden md:flex" />
                        <div className="flex flex-wrap gap-x-4 gap-y-2 md:gap-x-6">
                            <CheckItem>Free on iOS &amp; Android</CheckItem>
                            <CheckItem>No credit card</CheckItem>
                        </div>
                    </div>
                </div>

                {/*
                  Desktop art, drawn at the 1440 frame's coordinates and scaled to 85%.
                  pointer-events-none: this layer spans the copy column too, and must
                  not swallow clicks on the store badges underneath.
                */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute right-[-20px] top-[20px] hidden h-[820px] w-[746px] origin-top-right scale-[0.85] xl:block"
                >
                    <Reveal from="right" delay={0.15} className="absolute left-[344px] top-[70px]">
                        <Phone
                            src="/home/screen-child-home.png"
                            alt=""
                            size="l"
                            priority
                            className="rotate-6 motion-safe:animate-float-slow [animation-delay:-3s]"
                        />
                    </Reveal>
                    <Reveal from="right" className="absolute left-[156px] top-[131px]">
                        <Phone
                            src="/home/screen-parent-home.png"
                            alt=""
                            size="l"
                            priority
                            className="-rotate-[4deg] motion-safe:animate-float-slow"
                        />
                    </Reveal>
                    <Reveal from="scale" delay={0.5} className="absolute left-[304px] top-[56px]">
                        <FloatStreak />
                    </Reveal>
                    <Reveal from="scale" delay={0.65} className="absolute left-[494px] top-[426px]">
                        <FloatReward />
                    </Reveal>
                    <Reveal from="scale" delay={0.8} className="absolute left-[4px] top-[516px]">
                        <FloatApproved />
                    </Reveal>
                    <Reveal delay={0.9} className="absolute left-[540px] top-[594px]">
                        <Image
                            src="/home/bear-default.png"
                            alt=""
                            width={206}
                            height={224}
                            className="h-[224px] w-[206px] origin-bottom object-contain motion-safe:animate-wave"
                        />
                    </Reveal>
                </div>
            </div>

            {/* Mobile/tablet art (from the 390 frame) */}
            <div
                aria-hidden
                className="pointer-events-none relative mx-auto mt-[35px] h-[480px] w-[390px] xl:hidden"
            >
                <Ring src="/home/ring.svg" className="left-[20px] top-[-20px] size-[400px]" />
                <Reveal from="up" delay={0.15} className="absolute left-[108px] top-[11px]">
                    <Phone
                        src="/home/screen-child-home.png"
                        alt=""
                        size="m"
                        priority
                        className="rotate-6 motion-safe:animate-float-slow [animation-delay:-3s]"
                    />
                </Reveal>
                <Reveal from="up" className="absolute left-[44px] top-[27px]">
                    <Phone
                        src="/home/screen-parent-home.png"
                        alt=""
                        size="m"
                        priority
                        className="-rotate-[4deg] motion-safe:animate-float-slow"
                    />
                </Reveal>
                <Reveal from="scale" delay={0.5} className="absolute left-[214px] top-[80px]">
                    <FloatReward compact />
                </Reveal>
                <Reveal from="scale" delay={0.65} className="absolute left-[16px] top-[300px]">
                    <FloatApproved compact />
                </Reveal>
                <Reveal delay={0.8} className="absolute left-[250px] top-[300px]">
                    <Image
                        src="/home/bear-default.png"
                        alt=""
                        width={140}
                        height={152}
                        className="h-[152px] w-[140px] origin-bottom object-contain motion-safe:animate-wave"
                    />
                </Reveal>
            </div>
        </section>
    );
}
