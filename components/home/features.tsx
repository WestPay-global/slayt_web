import Image from "next/image";
import Link from "next/link";

import { Reveal } from "./motion";
import { Eyebrow, Glow, Phone, Script, SectionTitle } from "./primitives";

const tileTitle = "text-[26px] font-[860] leading-[32px] tracking-[-0.02em] md:text-[28px] md:leading-[34px]";
const tileBody = "text-[15px] leading-[23px] md:text-[16px] md:leading-[24px]";

export default function Features() {
    return (
        <section id="features" className="scroll-mt-6 px-4 py-12 md:px-6 md:py-16">
            <Reveal className="flex flex-col items-center gap-4 text-center">
                <Eyebrow>Features</Eyebrow>
                <SectionTitle className="max-w-[900px]">
                    Built for <Script className="text-brand-blue">real</Script> family life.
                </SectionTitle>
            </Reveal>

            <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 pt-8 md:gap-6 md:pt-10">
                <div className="grid gap-4 md:gap-6 lg:grid-cols-[700fr_476fr]">
                    {/* Routines that stick */}
                    <Reveal
                        from="left"
                        className="relative h-[540px] overflow-hidden rounded-[28px] bg-brand-navy md:h-[560px] md:rounded-[36px]"
                    >
                        <Glow
                            src="/home/feature-glow.svg"
                            bleed={30.77}
                            className="left-[300px] top-[220px] size-[520px]"
                        />
                        <Glow
                            src="/home/feature-glow2.svg"
                            bleed={38.89}
                            className="left-[-120px] top-[420px] size-[360px]"
                        />
                        <div className="relative flex max-w-[340px] flex-col gap-3 p-6 md:p-10">
                            <h3 className={`${tileTitle} text-white`}>
                                Routines that <Script className="text-brand-teal">stick</Script>.
                            </h3>
                            <p className={`${tileBody} text-ink-on-dark`}>
                                Streaks and reminders, so the routine isn’t only on you.
                            </p>
                        </div>
                        <Reveal
                            from="up"
                            delay={0.25}
                            className="absolute right-[-30px] top-[180px] md:right-[71px] md:top-[60px]"
                        >
                            <Phone
                                src="/home/screen-child-home.png"
                                alt="Child home screen with a 5-day streak mission"
                                size="m"
                                className="rotate-[5deg] motion-safe:animate-float-slow"
                            />
                        </Reveal>
                        <Reveal
                            from="scale"
                            delay={0.5}
                            className="absolute bottom-6 left-4 md:bottom-auto md:left-10 md:top-[410px]"
                        >
                            <div className="flex items-center gap-3 rounded-[20px] bg-white py-3 pl-4 pr-5 shadow-[0_18px_40px_#0b2e4e2e] motion-safe:animate-float [animation-delay:-1.5s]">
                                <Image
                                    src="/home/flame.png"
                                    alt=""
                                    width={32}
                                    height={37}
                                    className="h-[37px] w-8 object-contain motion-safe:animate-sway"
                                />
                                <span className="flex flex-col">
                                    <span className="text-[12px] font-medium leading-[16px] text-ink-muted">
                                        Streak mission
                                    </span>
                                    <span className="text-[15px] font-bold leading-[20px] text-ink-primary">
                                        Keep your 5-day streak alive
                                    </span>
                                </span>
                            </div>
                        </Reveal>
                    </Reveal>

                    <div className="flex flex-col gap-4 md:gap-6">
                        {/* Parents stay in control */}
                        <Reveal
                            from="right"
                            delay={0.1}
                            className="group relative h-[400px] overflow-hidden rounded-[28px] bg-surface-tint-blue md:h-[268px] md:rounded-[36px]"
                        >
                            <div className="flex flex-col gap-3 p-6 md:w-[280px] md:p-9 md:pr-0">
                                <h3 className={`${tileTitle} text-ink-primary`}>
                                    Parents stay in <Script className="text-brand-blue">control</Script>.
                                </h3>
                                <p className={`${tileBody} text-ink-secondary`}>
                                    You approve the work and see the week at a glance.
                                </p>
                            </div>
                            <Phone
                                src="/home/screen-habit-report.png"
                                alt="Habit report screen showing a child’s week at a glance"
                                className="absolute left-1/2 top-[200px] -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-3 md:left-auto md:right-[3px] md:top-9 md:translate-x-0"
                            />
                        </Reveal>

                        {/* Rewards that feel earned */}
                        <Reveal
                            from="right"
                            delay={0.2}
                            className="relative h-[340px] overflow-hidden rounded-[28px] bg-surface-tint-teal md:h-[268px] md:rounded-[36px]"
                        >
                            <div className="flex flex-col gap-3 p-6 md:w-[280px] md:p-9 md:pr-0">
                                <h3 className={`${tileTitle} text-ink-primary`}>
                                    Rewards that feel <Script className="text-brand-teal-ink">earned</Script>.
                                </h3>
                                <p className={`${tileBody} text-ink-secondary`}>
                                    Points turn into rewards you pick.
                                </p>
                            </div>
                            <div
                                aria-hidden
                                className="absolute bottom-[10px] right-0 h-[230px] w-[186px] origin-bottom-right scale-[0.75] md:scale-[0.9]"
                            >
                                <Image
                                    src="/home/popcorn.png"
                                    alt=""
                                    width={120}
                                    height={119}
                                    className="absolute left-[17px] top-[8px] h-[119px] w-[120px] rotate-[8deg] object-contain motion-safe:animate-sway"
                                />
                                <Image
                                    src="/home/coin.png"
                                    alt=""
                                    width={72}
                                    height={68}
                                    className="absolute left-0 top-[112px] h-[68px] w-[72px] object-contain motion-safe:animate-coin-spin"
                                />
                                <Image
                                    src="/home/coin.png"
                                    alt=""
                                    width={52}
                                    height={50}
                                    className="absolute left-[85px] top-[131px] h-[50px] w-[52px] -rotate-[14deg] object-contain motion-safe:animate-coin-spin [animation-delay:-1.6s]"
                                />
                            </div>
                        </Reveal>
                    </div>
                </div>

                {/* Private by design */}
                <Reveal className="flex flex-col items-start gap-5 rounded-[28px] border border-line-subtle bg-white p-6 md:flex-row md:items-center md:gap-7 md:rounded-[32px] md:px-9 md:py-7">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-[18px] bg-brand-navy md:size-[72px] md:rounded-[22px]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/home/icon-shield.svg" alt="" className="size-7 md:size-9" />
                    </span>
                    <div className="flex flex-1 flex-col gap-[6px]">
                        <h3 className={`${tileTitle} text-ink-primary`}>
                            Private by <Script className="text-brand-blue">design</Script>.
                        </h3>
                        <p className={`${tileBody} text-ink-secondary`}>
                            Parent-managed accounts, set up and run by you.
                        </p>
                    </div>
                    <Link
                        href="/privacy"
                        className="group flex items-center gap-2 whitespace-nowrap text-[15px] font-semibold leading-[20px] text-brand-blue hover:underline"
                    >
                        Read our privacy policy
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src="/home/icon-arrow-blue.svg"
                            alt=""
                            className="size-4 transition-transform group-hover:translate-x-1"
                        />
                    </Link>
                </Reveal>
            </div>
        </section>
    );
}
