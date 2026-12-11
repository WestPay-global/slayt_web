import { Metadata } from "next";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import FinalCta from "@/components/home/final-cta";
import TermsContent from "@/components/terms/terms-content";
import TermsHero from "@/components/terms/hero";

export const metadata: Metadata = {
    title: "Terms of Service",
    description:
        "Read our Terms of Service to understand the rules and guidelines for using the Slayt family chore and habit-building platform.",
    keywords: ["terms of service", "slayt terms", "user agreement"],
    alternates: { canonical: "/terms" },
};

export default function TermsPage() {
    return (
        <main>
            <Navbar />
            <TermsHero />
            <TermsContent />
            <FinalCta />
            <Footer />
        </main>
    );
}
