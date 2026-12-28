import { Metadata } from "next";
import { ogImage } from "@/lib/og";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PricingPlans from "@/components/pricing/pricing-plans";

const title = "Slayt Pricing — Start Free, Family Plan from 25¢/day";
const description =
    "Start Slayt free for one child with no credit card required, or upgrade to Slayt Family from 25¢ a day for up to 5 children, unlimited rewards, co-parent access, and weekly habit reports.";

export const metadata: Metadata = {
    title: { absolute: title },
    description,
    alternates: { canonical: "/pricing" },
    openGraph: {
        type: "website",
        url: "https://theslayt.com/pricing",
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

export default function Page() {
    return (
        <main className="fit-desktop bg-surface-page">
            <Navbar />
            <PricingPlans />
            <Footer />
        </main>
    );
}
