import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, NavLink } from 'react-router-dom';
import { SITE } from '@/config/site';
const navLinkClass = ({ isActive }) => `px-3 py-2 text-sm font-medium ${isActive ? 'text-accent' : 'text-primary/80 hover:text-primary'}`;
export function Header() {
    return (_jsx("header", { className: "sticky top-0 z-40 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70 border-b border-black/5", children: _jsxs("div", { className: "container flex items-center justify-between h-16", children: [_jsxs(Link, { to: "/", className: "flex items-center gap-2", "aria-label": SITE.name, children: [_jsx(Logo, { className: "h-7 w-7" }), _jsx("span", { className: "font-heading text-lg sm:text-xl tracking-tight text-primary", children: SITE.name })] }), _jsxs("nav", { className: "hidden md:flex items-center gap-1", "aria-label": "Primary", children: [_jsx(NavLink, { to: "/", className: navLinkClass, end: true, children: "Home" }), _jsx(NavLink, { to: "/listings", className: navLinkClass, children: "Listings" }), _jsx(NavLink, { to: "/about", className: navLinkClass, children: "About" }), _jsx(NavLink, { to: "/contact", className: navLinkClass, children: "Contact" })] }), _jsx("div", { className: "hidden md:flex items-center gap-3", children: _jsx("a", { href: `tel:${SITE.phone}`, className: "btn btn-outline text-sm", "data-cta": "call-now", children: "Call now" }) })] }) }));
}
export function Logo({ className = '' }) {
    // Simple maple leaf + stone motif
    return (_jsx("svg", { className: className, viewBox: "0 0 64 64", xmlns: "http://www.w3.org/2000/svg", role: "img", "aria-label": "Logo", children: _jsxs("g", { fill: "none", fillRule: "evenodd", children: [_jsx("path", { d: "M24 10l8 10 8-10-3 12 9-2-8 8 8 8-9-2 3 12-8-10-8 10 3-12-9 2 8-8-8-8 9 2z", fill: "#B8860B" }), _jsx("rect", { x: "12", y: "44", width: "40", height: "8", rx: "2", fill: "#2E2E2E" })] }) }));
}
