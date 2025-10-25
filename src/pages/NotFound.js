import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
export default function NotFoundPage() {
    return (_jsxs("main", { className: "container my-16 text-center", children: [_jsx(SEO, { title: "Page Not Found" }), _jsx("h1", { className: "text-4xl font-heading", children: "404" }), _jsx("p", { className: "mt-2 text-primary/80", children: "The page you\u2019re looking for isn\u2019t available." }), _jsx(Link, { to: "/", className: "btn btn-accent mt-6", children: "Return home" })] }));
}
