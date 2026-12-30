import DemoDialog from "./demo-dialog";
import { Reveal } from "./motion";
import { Eyebrow, Phone, Script, SectionTitle } from "./primitives";

const steps = [
    {
        n: "01",
        title: "Assign tasks once",
        body: "Set Missions and routines one time, then let the routine run.",
        screen: "/home/screen-parent-home.png",
        alt: "Slayt parent home screen showing kids’ points and pending approvals",
        bg: "bg-surface-tint-blue",
    },
    {
        n: "02",
        title: "Kids check them off",
        body: "Your child ticks tasks off in their own themed app.",
        screen: "/home/screen-child-home.png",
        alt: "Slayt child home screen with a streak mission and today’s Missions",
        bg: "bg-surface-tint-teal",
    },
    {
        n: "03",
        title: "Points become rewards you choose",
        body: "Approve the work and points turn into rewards you pick.",
        screen: "/home/screen-family.png",
        alt: "Slayt family system screen listing default Missions and rewards",
        bg: "bg-surface-tint-blue",
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="scroll-mt-6 px-4 py-10 md:px-6 md:py-16">
            <Reveal className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-4 rounded-[32px] bg-white px-4 pb-10 pt-12 text-center shadow-[0_24px_60px_#0b2e4e0f] md:rounded-[48px] md:px-10 md:pb-12 md:pt-16">
                <Eyebrow>Three simple steps</Eyebrow>
                <SectionTitle>
                    How it <Script className="text-brand-blue">works</Script>
                </SectionTitle>

                <ol className="grid w-full gap-4 pt-4 text-left md:pt-6 lg:grid-cols-3 lg:gap-6">
                    {steps.map((s, i) => (
                        <Reveal
                            as="li"
                            key={s.n}
                            delay={i * 0.15}
                            className={`group relative h-[480px] overflow-hidden rounded-[28px] md:h-[520px] md:rounded-[32px] ${s.bg}`}
                        >
                            <div className="flex flex-col items-start gap-[10px] p-6 md:p-7">
                                <span className="flex h-9 items-center rounded-full bg-brand-navy px-[13px] text-[15px] font-bold leading-[20px] tracking-[0.04em] text-brand-teal">
                                    {s.n}
                                </span>
                                <h3 className="text-[20px] font-bold leading-[26px] tracking-[-0.02em] text-ink-primary md:text-[22px] md:leading-[28px]">
                                    {s.title}
                                </h3>
                                <p className="text-[15px] leading-[23px] text-ink-secondary md:text-[16px] md:leading-[24px]">
                                    {s.body}
                                </p>
                            </div>
                            <Phone
                                src={s.screen}
                                alt={s.alt}
                                className="absolute left-1/2 top-[210px] -translate-x-1/2 transition-transform duration-500 group-hover:-translate-y-3"
                            />
                        </Reveal>
                    ))}
                </ol>

                <DemoDialog />
            </Reveal>
        </section>
    );
}
