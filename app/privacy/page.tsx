import { Metadata } from "next";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FinalCta from "@/components/home/final-cta";
import PrivacyContent from "@/components/privacy/privacy-content";
import PrivacyHero from "@/components/privacy/hero";

export const metadata: Metadata = {
    title: "Privacy Policy",
    description:
        "We take your family's privacy seriously. Read our privacy policy to understand how we protect your data with strong encryption and full transparency.",
    keywords: [
        "privacy policy",
        "data protection",
        "family app privacy",
        "slayt privacy",
    ],
    alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
    return (
        <main className="fit-desktop">
            <Navbar />
            <PrivacyHero />
            <PrivacyContent />
            <FinalCta />
            <Footer />
        </main>
    );
}
