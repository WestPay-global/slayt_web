import Link from "next/link";

import UtmLink from "@/components/analytics/utm-link";
import { LogoLockup, StoreBadges } from "@/components/home/primitives";
import { ADDRESS, SUPPORT_EMAIL, SUPPORT_PHONE } from "@/lib/links";

const columns = [
    {
        title: "Product",
        links: [
            { label: "Features", href: "/#features" },
            { label: "How it works", href: "/#how-it-works" },
            { label: "Pricing", href: "/#pricing" },
            { label: "Assessment", href: "/assessment" },
        ],
    },
    {
        title: "Resources",
        links: [
            { label: "Blog", href: "/blog" },
            { label: "FAQ", href: "/#faq" },
            { label: "Contact", href: "/contact" },
        ],
    },
    {
        title: "Legal",
        links: [
            { label: "Privacy policy", href: "/privacy" },
            { label: "Terms", href: "/terms" },
            { label: "Accessibility", href: "/accessibility" },
        ],
    },
];

const contact = [
    { icon: "/home/icon-mail-teal.svg", label: SUPPORT_EMAIL, href: `mailto:${SUPPORT_EMAIL}` },
    { icon: "/home/icon-phone.svg", label: SUPPORT_PHONE, href: `tel:${SUPPORT_PHONE}` },
    { icon: "/home/icon-pin.svg", label: ADDRESS, href: null },
];

export default function Footer() {
    return (
        <footer
            id="footer"
            className="fit-desktop rounded-t-[36px] bg-brand-navy-deep px-6 pb-10 pt-14 md:rounded-t-[48px] md:pt-16"
        >
            <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 md:gap-12">
                <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 xl:flex xl:justify-between">
                    <div className="col-span-2 flex flex-col items-start gap-4 md:col-span-3 xl:w-[300px]">
                        <Link href="/" aria-label="Slayt home">
                            <LogoLockup />
                        </Link>
                        <p className="text-[14px] leading-[22px] text-ink-on-dark">
                            A parenting app for routines, rewards, and staying in control.
                        </p>
                        <StoreBadges size="sm" placement="footer" className="flex-nowrap md:gap-[10px]" />
                    </div>

                    {columns.map((col) => (
                        <div key={col.title} className="flex flex-col gap-3 xl:w-[150px]">
                            <h4 className="text-[14px] font-bold leading-[20px] tracking-[0.02em] text-white">
                                {col.title}
                            </h4>
                            <ul className="flex flex-col gap-[10px]">
                                {col.links.map((l) => {
                                    // The assessment link keeps the visitor's UTMs.
                                    const LinkTag = l.href === "/assessment" ? UtmLink : Link;
                                    return (
                                        <li key={l.label}>
                                            <LinkTag
                                                href={l.href}
                                                className="text-[14px] leading-[20px] text-ink-on-dark transition-colors hover:text-white"
                                            >
                                                {l.label}
                                            </LinkTag>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}

                    <div className="col-span-2 flex flex-col gap-3 md:col-span-3 xl:w-[280px]">
                        <h4 className="text-[14px] font-bold leading-[20px] tracking-[0.02em] text-white">
                            Contact
                        </h4>
                        <ul className="flex flex-col gap-3">
                            {contact.map((c) => {
                                const inner = (
                                    <>
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={c.icon} alt="" className="mt-[2px] size-4 shrink-0" />
                                        <span className="break-words">
                                            {c.label.includes("@") ? (
                                                <>
                                                    {c.label.split("@")[0]}@<wbr />
                                                    {c.label.split("@")[1]}
                                                </>
                                            ) : (
                                                c.label
                                            )}
                                        </span>
                                    </>
                                );
                                const cls =
                                    "flex items-start gap-[10px] text-[14px] leading-[20px] text-ink-on-dark";
                                return (
                                    <li key={c.label}>
                                        {c.href ? (
                                            <a
                                                href={c.href}
                                                className={`${cls} transition-colors hover:text-white`}
                                            >
                                                {inner}
                                            </a>
                                        ) : (
                                            <span className={cls}>{inner}</span>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                <hr className="border-0 border-t border-white/[0.12]" />

                <div className="flex flex-col gap-2 text-[13px] leading-[18px] text-ink-on-dark md:flex-row md:justify-between">
                    <p>© 2026 Slayt. All rights reserved.</p>
                    <p>Made with care for families.</p>
                </div>
            </div>
        </footer>
    );
}
