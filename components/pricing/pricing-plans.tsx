"use client";

import { useState } from "react";

import GetAppButton from "@/components/home/get-app-button";
import { CheckItem, Eyebrow, Script, SectionTitle } from "@/components/home/primitives";
import { cn } from "@/lib/utils";

type Billing = "monthly" | "yearly";
type PriceView = { price: string; period?: string; lines: [string, string] };

type Plan = {
    name: string;
    pill?: string;
    /** A single view when the price doesn't depend on the billing toggle. */
    view: PriceView | Record<Billing, PriceView>;
    /** Shows the second price line in bold. */
    boldSecondLine?: boolean;
    listTitle: string;
    items: string[];
    /** null while the plan can't be bought yet. */
    cta: string | null;
    /** Overrides the heading of the CTA's desktop store chooser. */
    ctaPopoverTitle?: string;
    featured?: boolean;
};

const plans: Plan[] = [
    {
        name: "Free",
        view: {
            price: "$0",
            lines: ["For one child · No credit card required", "Let the little wins begin."],
        },
        boldSecondLine: true,
        listTitle: "What’s included:",
        items: [
            "1 child",
            "3 rewards",
            "Daily Missions",
            "Points for completed Missions",
            "One-tap parent approval",
            "iOS & Android",
        ],
        cta: "Start free",
    },
    {
        name: "Family",
        pill: "Up to 5 children",
        view: {
            yearly: {
                price: "25¢",
                period: "/ day",
                lines: ["US$89.99 billed yearly · Save US$17.89/yr", "or 30¢/day at US$8.99/mo"],
            },
            monthly: {
                price: "30¢",
                period: "/ day",
                lines: ["US$8.99 billed monthly", "Save 17% (US$17.89/yr) with yearly"],
            },
        },
        listTitle: "Everything in Free, plus:",
        items: [
            "Up to 5 children",
            "Unlimited rewards",
            "Co-parent access",
            "Weekly habit reports",
            "Smart reminders & suggestions",
            "Extra kids’ themes",
        ],
        cta: "Choose Family",
        ctaPopoverTitle: "Get Slayt on iOS & Android",
        featured: true,
    },
    {
        name: "Family Plus",
        pill: "Coming soon",
        view: {
            yearly: {
                price: "49¢",
                period: "/ day",
                lines: ["US$179.99 billed yearly · Save US$35.89/yr", "or 60¢/day at US$17.99/mo"],
            },
            monthly: {
                price: "60¢",
                period: "/ day",
                lines: ["US$17.99 billed monthly", "Save 17% (US$35.89/yr) with yearly"],
            },
        },
        listTitle: "Everything in Family, plus:",
        items: [
            "Unlimited children",
            "All themes, including Knight & Ninja",
            "Full analytics",
            "Priority support",
        ],
        cta: null,
    },
];

function BillingToggle({ value, onChange }: { value: Billing; onChange: (b: Billing) => void }) {
    return (
        // From sm up "Save 17%" hangs off the side so the toggle itself stays centred.
        <div className="relative flex items-center gap-2">
            <div
                role="group"
                aria-label="Billing period"
                className="flex rounded-full border border-line-subtle bg-[#e8eff6] p-[5px]"
            >
                {(["monthly", "yearly"] as const).map((b) => (
                    <button
                        key={b}
                        type="button"
                        aria-pressed={value === b}
                        onClick={() => onChange(b)}
                        className={cn(
                            "h-10 w-[92px] rounded-full sm:w-[112px] text-[15px] font-semibold leading-[20px] transition-colors",
                            value === b
                                ? "bg-brand-navy text-white shadow-[0_4px_12px_#0b2e4e2e]"
                                : "text-ink-secondary hover:text-ink-primary",
                        )}
                    >
                        {b === "monthly" ? "Monthly" : "Yearly"}
                    </button>
                ))}
            </div>
            <span className="whitespace-nowrap text-[15px] font-semibold leading-[20px] text-brand-blue sm:absolute sm:left-full sm:ml-2">
                Save 17%
            </span>
        </div>
    );
}

function ComparisonStrip({ billing }: { billing: Billing }) {
    return (
        <div className="grid items-center gap-6 rounded-[28px] border border-line-subtle bg-white p-5 shadow-[0_10px_30px_#0b2e4e0d] md:p-6 lg:grid-cols-2 lg:gap-10">
            <div className="flex flex-col gap-2 px-1 pt-2 md:px-5 lg:border-r lg:border-line-subtle lg:py-1">
                <Eyebrow className="md:text-[13px]">The real comparison</Eyebrow>
                <p className="max-w-[470px] text-[21px] font-bold leading-[28px] tracking-[-0.02em] text-ink-primary md:text-[25px] md:leading-[33px]">
                    10 minutes a day repeating reminders adds up to about 60 hours a year.
                </p>
            </div>
            <div className="flex flex-col gap-1 rounded-[22px] border-2 border-brand-teal/50 bg-brand-navy px-6 py-5 md:px-9 md:py-6">
                <p className="text-[21px] font-bold leading-[28px] tracking-[-0.02em] text-white md:text-[22px] md:leading-[30px]">
                    Slayt Family ·{" "}
                    <span className="whitespace-nowrap text-brand-teal">
                        {billing === "yearly" ? "25¢" : "30¢"} a day
                    </span>{" "}
                    on the {billing} plan
                </p>
                <p className="text-[16px] font-medium leading-[24px] text-white md:text-[17px]">
                    Less than one takeaway coffee a week.
                </p>
            </div>
        </div>
    );
}

function PlanCard({ plan, billing }: { plan: Plan; billing: Billing }) {
    const { featured } = plan;
    const view = "price" in plan.view ? plan.view : plan.view[billing];
    const [firstLine, secondLine] = view.lines;

    return (
        <li
            className={cn(
                "flex flex-col gap-6 rounded-[28px] p-7 md:p-8",
                featured
                    ? "border-2 border-brand-teal/50 bg-brand-navy shadow-[0_24px_80px_#1ea5fc59]"
                    : "border border-line-subtle bg-white shadow-[0_10px_30px_#0b2e4e0d]",
            )}
        >
            <div className="flex flex-col gap-[10px]">
                <div className="flex min-h-[26px] flex-wrap items-center gap-x-[10px] gap-y-1">
                    <h2
                        className={cn(
                            "text-[18px] font-bold leading-[22px] tracking-normal",
                            featured ? "text-brand-teal" : "text-brand-blue",
                        )}
                    >
                        {plan.name}
                    </h2>
                    {plan.pill && (
                        <span
                            className={cn(
                                "whitespace-nowrap rounded-full border px-[11px] py-[3px] text-[12.5px] font-semibold leading-[18px]",
                                featured
                                    ? "border-brand-teal/40 bg-brand-teal/20 text-brand-teal"
                                    : "border-line-subtle bg-[#e8eff6] text-ink-primary",
                            )}
                        >
                            {plan.pill}
                        </span>
                    )}
                </div>
                <p className="flex items-baseline gap-[6px] whitespace-nowrap">
                    <span
                        className={cn(
                            "text-[40px] font-[860] leading-[46px] tracking-[-0.03em] md:text-[44px] md:leading-[50px]",
                            featured ? "text-white" : "text-ink-primary",
                        )}
                    >
                        {view.price}
                    </span>
                    {view.period && (
                        <span
                            className={cn(
                                "text-[15px] font-medium leading-[20px]",
                                featured ? "text-ink-on-dark" : "text-ink-muted",
                            )}
                        >
                            {view.period}
                        </span>
                    )}
                </p>
                <div
                    className={cn(
                        "flex flex-col gap-[6px] text-[15px] leading-[23px]",
                        featured ? "text-ink-on-dark" : "text-ink-secondary",
                    )}
                >
                    <p>{firstLine}</p>
                    <p className={cn(plan.boldSecondLine && "font-semibold text-ink-primary")}>{secondLine}</p>
                </div>
            </div>

            <hr className={cn("border-0 border-t", featured ? "border-white/[0.14]" : "border-line-subtle")} />

            <div className="flex flex-col gap-[14px]">
                <h3
                    className={cn(
                        "text-[14px] font-bold leading-[20px] tracking-normal",
                        featured ? "text-white" : "text-ink-primary",
                    )}
                >
                    {plan.listTitle}
                </h3>
                <ul className="flex flex-col gap-[14px]">
                    {plan.items.map((item) => (
                        <li key={item}>
                            <CheckItem tone={featured ? "dark" : "light"} className="whitespace-normal">
                                {item}
                            </CheckItem>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-auto">
                {plan.cta ? (
                    <GetAppButton
                        side="top"
                        placement="pricing"
                        popoverTitle={plan.ctaPopoverTitle}
                        className={cn("h-11 w-full text-white", featured ? "bg-brand-blue" : "bg-brand-navy")}
                    >
                        {plan.cta}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/home/icon-arrow-white.svg" alt="" className="size-4" />
                    </GetAppButton>
                ) : (
                    <button
                        type="button"
                        disabled
                        className="h-11 w-full cursor-not-allowed rounded-full border border-line-subtle bg-[#e8eff6] text-[15px] font-semibold leading-[20px] text-ink-secondary"
                    >
                        Coming soon
                    </button>
                )}
            </div>
        </li>
    );
}

export default function PricingPlans() {
    const [billing, setBilling] = useState<Billing>("yearly");

    return (
        <section className="px-4 pb-16 pt-14 md:px-6 md:pb-24 md:pt-20">
            <div className="flex flex-col items-center gap-4 text-center">
                <SectionTitle as="h1">
                    Less reminding. More{" "}
                    <Script className="whitespace-nowrap text-brand-blue">“I did it!”</Script>
                </SectionTitle>
                <p className="max-w-[700px] text-[16px] leading-[24px] text-ink-secondary md:text-[18px] md:leading-[27px]">
                    Set Missions, let kids tick them off, and approve rewards in a tap.{" "}
                    <strong className="font-semibold text-ink-primary md:block">
                        Independence for kids. Peace of mind for parents.
                    </strong>
                </p>
                <div className="pt-3 md:pt-4">
                    <BillingToggle value={billing} onChange={setBilling} />
                </div>
            </div>

            <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-8 pt-10 md:gap-12 md:pt-12">
                <ComparisonStrip billing={billing} />
                <ul className="grid gap-6 lg:grid-cols-3">
                    {plans.map((plan) => (
                        <PlanCard key={plan.name} plan={plan} billing={billing} />
                    ))}
                </ul>
            </div>

            <p className="mx-auto max-w-[760px] pt-8 text-center text-[14px] font-medium leading-[21px] text-ink-muted md:pt-9 md:text-[15px]">
                Prices in USD. Savings compared with 12 monthly payments. Daily rates are approximate equivalents.
            </p>

            <aside className="mx-auto mt-8 flex w-full max-w-[1000px] flex-col items-start gap-4 rounded-[28px] border border-line-subtle bg-white p-7 shadow-[0_10px_30px_#0b2e4e0d] sm:flex-row sm:items-center sm:gap-6 md:mt-10 md:px-9">
                <span className="flex size-[52px] shrink-0 items-center justify-center rounded-full bg-surface-tint-blue">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/home/icon-check-circle-blue.svg" alt="" className="size-7" />
                </span>
                <div className="flex flex-col gap-1">
                    <h2 className="text-[20px] font-bold leading-[28px] tracking-[-0.02em] text-ink-primary md:text-[22px]">
                        When does Family make sense?
                    </h2>
                    <p className="text-[16px] leading-[25px] text-ink-secondary md:text-[17px] md:leading-[26px]">
                        Choose Family to add a sibling, share approvals with a co-parent, or offer more than three
                        rewards. For more than five children, Family Plus is coming soon.
                    </p>
                </div>
            </aside>
        </section>
    );
}
