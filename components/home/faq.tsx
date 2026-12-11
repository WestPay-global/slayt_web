"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";

import { homeFaqs } from "@/data/home-faq";
import { SUPPORT_EMAIL } from "@/lib/links";
import { Reveal } from "./motion";
import { Eyebrow, Script } from "./primitives";

/** Lets the long support address wrap after the "@" instead of mid-word. */
function EmailText() {
    const [user, domain] = SUPPORT_EMAIL.split("@");
    return (
        <span>
            {user}@<wbr />
            {domain}
        </span>
    );
}

export default function Faq() {
    return (
        <section id="faq" className="scroll-mt-6 px-4 pb-14 pt-12 md:px-6 md:pb-20 md:pt-16">
            <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 lg:flex-row lg:gap-16">
                <Reveal from="left" className="flex flex-col items-start gap-4 lg:w-[420px] lg:shrink-0">
                    <Eyebrow>FAQ</Eyebrow>
                    <h2 className="text-[32px] font-[860] leading-[38px] tracking-[-0.03em] text-ink-primary md:text-[40px] md:leading-[48px]">
                        Questions before you <Script className="mr-[0.16em] text-brand-blue">start</Script>?
                    </h2>
                    <p className="text-[16px] leading-[24px] text-ink-secondary md:text-[17px] md:leading-[26px]">
                        Quick answers for parents. Still curious? We’re happy to help.
                    </p>
                    <a
                        href={`mailto:${SUPPORT_EMAIL}`}
                        className="flex max-w-full items-center gap-[10px] rounded-2xl border border-brand-blue/40 bg-surface-tint-blue py-3 pl-4 pr-[18px] text-[15px] font-semibold leading-[20px] text-brand-blue transition-colors hover:bg-[#d9efff]"
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/home/icon-mail.svg" alt="" className="size-5 shrink-0" />
                        <EmailText />
                    </a>
                </Reveal>

                <AccordionPrimitive.Root
                    type="single"
                    collapsible
                    defaultValue={homeFaqs[0].q}
                    className="flex flex-1 flex-col gap-3"
                >
                    {homeFaqs.map((f, i) => (
                        <Reveal key={f.q} delay={i * 0.08}>
                            <AccordionPrimitive.Item
                                value={f.q}
                                className="group rounded-[20px] border border-line-subtle bg-white transition-shadow data-[state=open]:border-brand-blue/35 data-[state=open]:[filter:drop-shadow(0_12px_16px_#0b2e4e14)]"
                            >
                                <AccordionPrimitive.Header>
                                    <AccordionPrimitive.Trigger className="flex w-full items-center gap-4 py-[18px] pl-5 pr-4 text-left md:pl-6 md:pr-5">
                                        <span className="flex-1 text-[16px] font-semibold leading-[24px] tracking-[-0.01em] text-ink-primary md:text-[18px] md:leading-[26px]">
                                            {f.q}
                                        </span>
                                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-tint-blue transition-colors group-data-[state=open]:bg-brand-blue">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src="/home/icon-plus.svg"
                                                alt=""
                                                className="size-4 group-data-[state=open]:hidden"
                                            />
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src="/home/icon-minus.svg"
                                                alt=""
                                                className="hidden size-4 group-data-[state=open]:block"
                                            />
                                        </span>
                                    </AccordionPrimitive.Trigger>
                                </AccordionPrimitive.Header>
                                <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                                    <p className="pb-5 pl-5 pr-4 pt-0 text-[15px] leading-[24px] text-ink-secondary md:pl-6 md:pr-5 md:text-[16px] md:leading-[25px]">
                                        {f.a}
                                    </p>
                                </AccordionPrimitive.Content>
                            </AccordionPrimitive.Item>
                        </Reveal>
                    ))}
                </AccordionPrimitive.Root>
            </div>
        </section>
    );
}
