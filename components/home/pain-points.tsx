import { Reveal } from "./motion";
import { Eyebrow, Script, SectionTitle } from "./primitives";

const pains = [
    { icon: "/home/icon-repeat.svg", text: "“You feel like a broken record.”", bg: "bg-surface-tint-blue" },
    {
        icon: "/home/icon-flame.svg",
        text: "“Every simple task turns into a battle.”",
        bg: "bg-surface-tint-teal",
    },
    { icon: "/home/icon-gift.svg", text: "“Rewards stop working.”", bg: "bg-surface-tint-blue" },
];

export default function PainPoints() {
    return (
        <section className="px-6 pb-8 pt-16 md:pb-12 md:pt-24">
            <Reveal className="flex flex-col items-center gap-4 text-center">
                <Eyebrow>For parents</Eyebrow>
                <SectionTitle className="max-w-[900px]">
                    Sound <Script className="mr-[0.16em] text-brand-blue">familiar</Script>?
                </SectionTitle>
                <p className="max-w-[700px] text-[16px] leading-[24px] text-ink-secondary md:text-[18px] md:leading-[27px]">
                    There’s a calmer way to get everyday tasks done.
                </p>
            </Reveal>
            <ul className="mx-auto grid w-full max-w-[1200px] gap-3 pt-8 md:grid-cols-3 md:gap-6 md:pt-10">
                {pains.map((p, i) => (
                    <Reveal
                        as="li"
                        key={p.text}
                        delay={i * 0.12}
                        className={`flex items-center gap-4 rounded-[22px] p-5 md:flex-col md:items-start md:gap-6 md:rounded-[28px] md:p-7 ${p.bg}`}
                    >
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-white shadow-[0_6px_16px_#0b2e4e14] md:size-12 md:rounded-2xl">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={p.icon} alt="" className="size-[22px] md:size-6" />
                        </span>
                        <p className="text-[18px] font-bold leading-[24px] tracking-[-0.02em] text-ink-primary md:text-[22px] md:leading-[28px]">
                            {p.text}
                        </p>
                    </Reveal>
                ))}
            </ul>
        </section>
    );
}
