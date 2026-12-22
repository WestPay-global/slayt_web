import GetAppButton from "./get-app-button";
import { Reveal } from "./motion";
import { CheckItem, Eyebrow, Script, SectionTitle } from "./primitives";

const plans = [
    {
        name: "Starter",
        price: "Free",
        period: null,
        blurb: "Everything you need to start a routine.",
        items: ["Tasks, points and rewards", "Parent approval", "iOS and Android"],
        cta: "Start free",
        featured: false,
    },
    {
        name: "Plus",
        price: "$8.99",
        period: "/ month",
        blurb: "More room as your family’s routine grows.",
        items: ["Everything in Starter", "More children and rewards", "Weekly habit reports"],
        cta: "Get Plus",
        featured: true,
    },
    {
        name: "Pro",
        price: "$17.99",
        period: "/ month",
        blurb: "The full Slayt experience for busy households.",
        items: ["Everything in Plus", "Every kids’ theme", "Priority support"],
        cta: "Get Pro",
        featured: false,
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="scroll-mt-6 px-4 pb-12 pt-16 md:px-6 md:pb-16 md:pt-24">
            <Reveal className="flex flex-col items-center gap-4 text-center">
                <Eyebrow>Pricing</Eyebrow>
                <SectionTitle className="max-w-[1000px]">
                    Start free. Grow when you’re <Script className="text-brand-blue">ready</Script>.
                </SectionTitle>
                <p className="max-w-[700px] text-[16px] leading-[24px] text-ink-secondary md:text-[18px] md:leading-[27px]">
                    Prices in USD. Pick the plan that fits your family.
                </p>
            </Reveal>

            <ul className="mx-auto grid w-full max-w-[1200px] items-center gap-4 pt-8 md:pt-10 lg:grid-cols-3 lg:gap-6">
                {plans.map((p, i) => (
                    <Reveal
                        as="li"
                        key={p.name}
                        delay={i * 0.12}
                        className={`flex flex-col gap-5 rounded-[28px] p-7 transition-transform duration-300 hover:-translate-y-1 md:p-8 ${
                            p.featured
                                ? "border-2 border-brand-teal/50 bg-brand-navy shadow-[0_30px_70px_#1ea5fc47]"
                                : "border border-line-subtle bg-white shadow-[0_10px_30px_#0b2e4e0d]"
                        }`}
                    >
                        <div className="flex flex-col gap-[10px]">
                            <h3
                                className={`text-[18px] font-bold leading-[22px] tracking-normal ${p.featured ? "text-brand-teal" : "text-brand-blue"}`}
                            >
                                {p.name}
                            </h3>
                            <p className="flex items-baseline gap-[6px] whitespace-nowrap">
                                <span
                                    className={`text-[40px] font-[860] leading-[46px] tracking-[-0.03em] md:text-[44px] md:leading-[50px] ${p.featured ? "text-white" : "text-ink-primary"}`}
                                >
                                    {p.price}
                                </span>
                                {p.period && (
                                    <span
                                        className={`text-[15px] font-medium leading-[20px] ${p.featured ? "text-ink-on-dark" : "text-ink-muted"}`}
                                    >
                                        {p.period}
                                    </span>
                                )}
                            </p>
                            <p
                                className={`text-[15px] leading-[23px] ${p.featured ? "text-ink-on-dark" : "text-ink-secondary"}`}
                            >
                                {p.blurb}
                            </p>
                        </div>
                        <hr
                            className={`border-0 border-t ${p.featured ? "border-white/[0.14]" : "border-line-subtle"}`}
                        />
                        <ul className="flex flex-col gap-[14px]">
                            {p.items.map((item) => (
                                <li key={item}>
                                    <CheckItem tone={p.featured ? "dark" : "light"}>{item}</CheckItem>
                                </li>
                            ))}
                        </ul>
                        <GetAppButton
                            side="top"
                            placement="pricing"
                            className={`h-11 w-full text-white ${p.featured ? "bg-brand-blue" : "bg-brand-navy"}`}
                        >
                            {p.cta}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src="/home/icon-arrow-white.svg" alt="" className="size-4" />
                        </GetAppButton>
                    </Reveal>
                ))}
            </ul>
        </section>
    );
}
