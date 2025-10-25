import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Helmet } from 'react-helmet-async';
import { SITE } from '@/config/site';
export const SEO = ({ title, description, jsonLd }) => {
    const fullTitle = title ? `${title} | ${SITE.name}` : SITE.name;
    const desc = description ?? 'Trusted local experts helping you buy and sell with confidence.';
    return (_jsxs(Helmet, { children: [_jsx("title", { children: fullTitle }), _jsx("meta", { name: "description", content: desc }), _jsx("meta", { property: "og:title", content: fullTitle }), _jsx("meta", { property: "og:description", content: desc }), _jsx("meta", { property: "og:type", content: "website" }), _jsx("meta", { name: "twitter:card", content: "summary_large_image" }), jsonLd && (_jsx("script", { type: "application/ld+json", children: JSON.stringify(jsonLd) }))] }));
};
export function businessJsonLd() {
    const { name, phone, address, city } = SITE;
    return {
        '@context': 'https://schema.org',
        '@type': 'RealEstateAgent',
        name,
        telephone: phone,
        areaServed: city,
        address: {
            '@type': 'PostalAddress',
            streetAddress: address.street,
            addressLocality: address.city,
            addressRegion: address.region,
            postalCode: address.postalCode,
            addressCountry: address.country,
        }
    };
}
