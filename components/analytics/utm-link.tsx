"use client";

import Link from "next/link";
import { useEffect, useState, type ComponentProps } from "react";

import { utmQueryString } from "@/lib/analytics";

/**
 * Internal link that keeps the visitor's UTMs in the query string, as well as
 * in storage (spec 3.4). `href` must be a plain path without a query.
 */
export default function UtmLink({ href, ...props }: ComponentProps<typeof Link> & { href: string }) {
    const [target, setTarget] = useState(href);

    useEffect(() => {
        setTarget(href + utmQueryString());
    }, [href]);

    return <Link href={target} {...props} />;
}
