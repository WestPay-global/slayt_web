import Script from "next/script";

const TAWK_PROPERTY_ID = "66d69395ea492f34bc0cff47";
const TAWK_WIDGET_ID = "1i6r310o1";

/**
 * tawk.to live chat, on every page. customStyle has to be set before the embed
 * loads. On phones the bubble is raised clear of the homepage's sticky install
 * bar, and zIndex keeps it above page content (navbar is 40) but under dialogs (50).
 */
const embed = `
window.Tawk_API = window.Tawk_API || {};
window.Tawk_LoadStart = new Date();
window.Tawk_API.customStyle = {
    visibility: {
        desktop: { position: "br", xOffset: 20, yOffset: 20 },
        mobile: { position: "br", xOffset: 16, yOffset: 96 }
    },
    zIndex: 45
};
(function () {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://embed.tawk.to/${TAWK_PROPERTY_ID}/${TAWK_WIDGET_ID}";
    s.charset = "UTF-8";
    s.setAttribute("crossorigin", "*");
    document.head.appendChild(s);
})();
`;

export default function LiveChat() {
    return (
        <Script id="tawk-to" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: embed }} />
    );
}
