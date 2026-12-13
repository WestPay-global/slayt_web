import { Metadata } from "next";
import { ogImage } from "@/lib/og";

import Hero from "@/components/home/hero";
import PainPoints from "@/components/home/pain-points";
import HowItWorks from "@/components/home/how-it-works";
import InteractiveDemo from "@/components/home/interactive-demo";
import Features from "@/components/home/features";
import Themes from "@/components/home/themes";
import Pricing from "@/components/home/pricing";
import Faq from "@/components/home/faq";
import { homeFaqs } from "@/data/home-faq";
import FinalCta from "@/components/home/final-cta";
import StickyInstallBar from "@/components/home/sticky-install-bar";
import { MotionProvider } from "@/components/home/motion";
import Footer from "@/components/footer";

const title = "Slayt | Parenting App for Confident, Independent Kids";
const description =
    "Assign tasks once. Kids earn points. You stay in control. Slayt is the parenting app for routines and rewards, free on iOS and Android.";

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: "/" },
    openGraph: {
        type: "website",
        url: "https://theslayt.com",
        siteName: "Slayt",
        title,
        description,
        images: [ogImage],
    },
    twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [ogImage.url],
    },
};

const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
};

export default function Page() {
    return (
        <main className="fit-desktop bg-surface-page">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
                }}
            />
            <MotionProvider>
                <Hero />
                <PainPoints />
                <HowItWorks />
                <InteractiveDemo />
                <Features />
                <Themes />
                <Pricing />
                <Faq />
                <FinalCta />
                <Footer />
                <StickyInstallBar />
            </MotionProvider>
        </main>
    );
}
