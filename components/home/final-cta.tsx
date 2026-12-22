import Image from "next/image";

import { Reveal } from "./motion";
import { CheckItem, Glow, Ring, Script, StoreBadges } from "./primitives";

export default function FinalCta() {
    return (
        <section className="fit-desktop px-4 pb-16 pt-4 md:px-6 md:pb-24 md:pt-6">
            <Reveal
                from="scale"
                className="relative mx-auto w-full max-w-[1200px] overflow-hidden rounded-[36px] bg-brand-blue md:rounded-[48px] lg:h-[400px]"
            >
                <Glow
                    src="/home/cta-glow-teal.svg"
                    bleed={28.57}
                    className="left-[640px] top-[-120px] size-[700px] max-lg:left-[-40px] max-lg:top-[260px]"
                />
                <Glow
                    src="/home/cta-glow-navy.svg"
                    bleed={34.62}
                    className="left-[-200px] top-[260px] size-[520px] max-lg:hidden"
                />
                <Ring
                    src="/home/cta-ring.svg"
                    className="left-[700px] top-[-80px] size-[560px] max-lg:left-[-60px] max-lg:top-[300px]"
                />

                <div className="relative z-10 flex flex-col items-start gap-4 px-6 pt-12 md:gap-5 md:px-[72px] md:pt-[72px] lg:w-[620px]">
                    <h2 className="text-[42px] font-[860] leading-[48px] tracking-[-0.03em] text-white md:text-[56px] md:leading-[62px]">
                        Get the app, <Script className="text-[1.61em] text-brand-navy">free</Script>.
                    </h2>
                    <p className="text-[17px] font-medium leading-[24px] text-white md:text-[19px] md:leading-[26px]">
                        On iOS and Android.
                    </p>
                    <StoreBadges size="sm" placement="final_cta" className="md:hidden" />
                    <StoreBadges size="lg" placement="final_cta" className="hidden md:flex" />
                    <CheckItem tone="white">No credit card</CheckItem>
                </div>

                {/* pointer-events-none: on desktop this layer covers the whole card, store badges included. */}
                <div
                    aria-hidden
                    className="pointer-events-none relative mt-4 h-[250px] lg:absolute lg:inset-0 lg:mt-0 lg:h-auto"
                >
                    <Reveal
                        from="up"
                        delay={0.3}
                        className="absolute bottom-[-10px] left-[calc(50%-170px)] lg:bottom-auto lg:left-[680px] lg:top-[100px]"
                    >
                        <Image
                            src="/home/bear-garden-lantern.png"
                            alt=""
                            width={250}
                            height={322}
                            className="h-[250px] w-[194px] origin-bottom object-contain motion-safe:animate-wave lg:h-[300px] lg:w-[233px]"
                        />
                    </Reveal>
                    <Reveal
                        from="up"
                        delay={0.45}
                        className="absolute bottom-0 left-[calc(50%+10px)] lg:bottom-auto lg:left-[900px] lg:top-[190px]"
                    >
                        <Image
                            src="/home/bear-salute.png"
                            alt=""
                            width={270}
                            height={218}
                            className="h-[156px] w-[193px] object-contain motion-safe:animate-float [animation-delay:-1s] lg:h-[200px] lg:w-[248px]"
                        />
                    </Reveal>
                </div>
            </Reveal>
        </section>
    );
}
