/**
 * Website ad tracking (Slayt Ad Analytics & Tracking Spec, 21 Dec 2026, section 3).
 *
 * Every event goes to GA4 and the Meta Pixel with the visitor's stored UTMs
 * and a shared event_id, so a future Meta Conversions API server event can be
 * de-duplicated against the browser one.
 *
 * Privacy (spec section 4): never pass names, emails, quiz answers or any
 * child data into these helpers. Automatic Advanced Matching stays OFF.
 */

import { PLAY_STORE_URL } from "@/lib/links";

export const GA4_ID = "G-24ZYY0BHYZ";
export const META_PIXEL_ID = "2426816521394216";
// Existing Google Ads tag, left as it was. New Google Ads setup is Phase 2.
export const GOOGLE_ADS_ID = "AW-17360140927";

// Off until counsel confirms whether a cookie/consent notice is needed for
// Australian visitors; until then UTMs live in sessionStorage only.
const PERSIST_UTM_COOKIE = false;
const UTM_COOKIE_DAYS = 30;

const UTM_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "gclid",
    "fbclid",
] as const;
const STORAGE_KEY = "slayt_utms";

export type Utms = Partial<Record<(typeof UTM_KEYS)[number], string>>;
type Params = Record<string, string | number | boolean | undefined>;

type Fbq = ((...args: unknown[]) => void) & {
    callMethod?: (...args: unknown[]) => void;
    queue: unknown[];
    push: Fbq;
    loaded: boolean;
    version: string;
    disablePushState?: boolean;
    allowDuplicatePageViews?: boolean;
};

declare global {
    interface Window {
        dataLayer: unknown[];
        gtag: (...args: unknown[]) => void;
        fbq: Fbq;
        _fbq: Fbq;
    }
}

/* ------------------------------------------------------------------ */
/* UTM capture & persistence (spec 3.4)                                */
/* ------------------------------------------------------------------ */

function readCookie(): Utms {
    const match = document.cookie.match(new RegExp(`(?:^|; )${STORAGE_KEY}=([^;]*)`));
    if (!match) return {};
    try {
        return JSON.parse(decodeURIComponent(match[1]));
    } catch {
        return {};
    }
}

/**
 * The visitor's campaign parameters. A URL carrying any UTM/click ID is a new
 * ad click and replaces what was stored; otherwise the stored set is returned,
 * so events after moving from / to /assessment keep their attribution.
 */
export function getUtms(): Utms {
    if (typeof window === "undefined") return {};

    const url = new URLSearchParams(window.location.search);
    const fromUrl: Utms = {};
    for (const key of UTM_KEYS) {
        const value = url.get(key);
        if (value) fromUrl[key] = value.slice(0, 200);
    }

    try {
        if (Object.keys(fromUrl).length > 0) {
            const json = JSON.stringify(fromUrl);
            sessionStorage.setItem(STORAGE_KEY, json);
            if (PERSIST_UTM_COOKIE) {
                const maxAge = UTM_COOKIE_DAYS * 24 * 60 * 60;
                document.cookie = `${STORAGE_KEY}=${encodeURIComponent(json)}; max-age=${maxAge}; path=/; SameSite=Lax; Secure`;
            }
            return fromUrl;
        }
        const stored = sessionStorage.getItem(STORAGE_KEY);
        if (stored) return JSON.parse(stored);
        return PERSIST_UTM_COOKIE ? readCookie() : {};
    } catch {
        // Storage blocked (private mode, etc.): fall back to the URL alone.
        return fromUrl;
    }
}

/** Stored UTMs as a query string ("" when there are none), for internal links. */
export function utmQueryString(): string {
    const utms = getUtms();
    const qs = new URLSearchParams(utms as Record<string, string>).toString();
    return qs ? `?${qs}` : "";
}

/**
 * Google Play link carrying the UTMs in &referrer= so the app can join
 * Android installs back to the ad via the Play Install Referrer API.
 * Play only reads utm_* and gclid from the referrer.
 */
export function playStoreUrl(): string {
    const utms = getUtms();
    const referrer = new URLSearchParams();
    for (const key of UTM_KEYS) {
        if (key !== "fbclid" && utms[key]) referrer.set(key, utms[key]!);
    }
    const value = referrer.toString();
    return value ? `${PLAY_STORE_URL}&referrer=${encodeURIComponent(value)}` : PLAY_STORE_URL;
}

/* ------------------------------------------------------------------ */
/* Tag bootstrap                                                       */
/* ------------------------------------------------------------------ */

let initialised = false;

/** Sets up gtag and the Meta Pixel once per page load. gtag.js itself is loaded by <Script> in the layout. */
export function initAnalytics() {
    if (initialised || typeof window === "undefined") return;
    initialised = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag =
        window.gtag ||
        function gtag() {
            // gtag.js expects the Arguments object, not an array.
            // eslint-disable-next-line prefer-rest-params
            window.dataLayer.push(arguments);
        };
    window.gtag("js", new Date());
    window.gtag("config", GOOGLE_ADS_ID);
    window.gtag("config", GA4_ID);

    // Meta Pixel base code (equivalent to Meta's snippet).
    if (!window.fbq) {
        const fbq = function (...args: unknown[]) {
            if (fbq.callMethod) fbq.callMethod(...args);
            else fbq.queue.push(args);
        } as Fbq;
        fbq.push = fbq;
        fbq.loaded = true;
        fbq.version = "2.0";
        fbq.queue = [];
        window.fbq = fbq;
        if (!window._fbq) window._fbq = fbq;

        const script = document.createElement("script");
        script.async = true;
        script.src = "https://connect.facebook.net/en_US/fbevents.js";
        document.head.appendChild(script);
    }
    // Route changes are tracked by <Analytics /> (one PageView per pathname,
    // with UTMs + event_id): stop fbevents sending its own bare PageView on
    // history changes, and let it accept ours after the first.
    window.fbq.disablePushState = true;
    window.fbq.allowDuplicatePageViews = true;
    // No automatic button-click / page-metadata collection: on /assessment
    // that would send the answer labels the parent taps.
    window.fbq("set", "autoConfig", false, META_PIXEL_ID);
    // init without user data: no manual or automatic advanced matching.
    window.fbq("init", META_PIXEL_ID);
}

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

function newEventId(): string {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
    return `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

function clean(params: Params): Record<string, string | number | boolean> {
    return Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== undefined && v !== ""),
    ) as Record<string, string | number | boolean>;
}

/** Meta PageView, with stored UTMs. GA4 page_view is automatic (Enhanced Measurement covers client-side navigation). */
export function trackPageView() {
    if (typeof window === "undefined" || !window.fbq) return;
    window.fbq("track", "PageView", clean({ ...getUtms() }), { eventID: newEventId() });
}

/**
 * Sends one website event to GA4 and the Meta Pixel with the same event_id.
 * `metaStandardEvent` sends a Meta standard event (e.g. "Lead") in place of a
 * custom event of the same name.
 */
export function trackEvent(
    name: string,
    params: Params = {},
    { metaStandardEvent }: { metaStandardEvent?: string } = {},
) {
    if (typeof window === "undefined") return;

    const eventId = newEventId();
    const payload = clean({ ...getUtms(), ...params });

    // send_to keeps these events out of the Google Ads tag.
    window.gtag?.("event", name, { ...payload, event_id: eventId, send_to: GA4_ID });

    if (metaStandardEvent) {
        window.fbq?.("track", metaStandardEvent, payload, { eventID: eventId });
    } else {
        window.fbq?.("trackCustom", name, payload, { eventID: eventId });
    }
}

export type StorePlatform = "ios" | "android";
export type BadgePlacement =
    | "hero"
    | "how_it_works"
    | "assessment_result"
    | "footer"
    | "header"
    | "final_cta"
    | "pricing"
    | "sticky_bar";

/**
 * gtag holds GA4 hits for ~5s and sends them early only on pagehide. A store
 * click hands the visitor to the App Store / Play app straight away (the page
 * is hidden, not unloaded, so timers can stall), so flush it now.
 */
function flushGa4() {
    try {
        window.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: false }));
    } catch {
        // Old browsers without PageTransitionEvent: the hit goes in the next batch.
    }
}

export function trackStoreBadgeClick(platform: StorePlatform, placement: BadgePlacement) {
    trackEvent("store_badge_click", { platform, placement });
    flushGa4();
}
