import Link from "next/link";

import { Reveal } from "./motion";

/**
 * Short pointer to /pricing. Keeps id="pricing": /pricing used to redirect
 * permanently to /#pricing, so old links and cached redirects still land here.
 */
export default function Pricing() {
    return (
        <section id="pricing" className="scroll-mt-6 px-4 py-8 md:px-6 md:py-10">
            <Reveal className="flex justify-center">
                <Link
                    href="/pricing"
                    className="flex h-12 items-center gap-2 rounded-full border border-brand-blue/40 bg-surface-tint-blue px-6 text-[16px] font-semibold leading-[20px] text-brand-blue transition-colors hover:bg-[#d9efff]"
                >
                    Start free — see plans
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/home/icon-arrow-blue.svg" alt="" className="size-4" />
                </Link>
            </Reveal>
        </section>
    );
}
