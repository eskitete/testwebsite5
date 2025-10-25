import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export const ContactForm = () => {
    const [status, setStatus] = useState('idle');
    const [submitting, setSubmitting] = useState(false);
    const onSubmit = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            // No backend; just simulate success
            await new Promise((r) => setTimeout(r, 600));
            setStatus('success');
            e.target.reset();
        }
        catch {
            setStatus('error');
        }
        finally {
            setSubmitting(false);
        }
    };
    return (_jsx("div", { className: "card p-6", children: _jsxs("form", { onSubmit: onSubmit, className: "grid grid-cols-1 md:grid-cols-2 gap-3", "aria-label": "Contact form", children: [_jsxs("div", { className: "grid gap-1", children: [_jsx("label", { htmlFor: "name", className: "text-sm", children: "Name" }), _jsx("input", { id: "name", name: "name", required: true, className: "rounded border border-black/10 px-3 py-2" })] }), _jsxs("div", { className: "grid gap-1", children: [_jsx("label", { htmlFor: "email", className: "text-sm", children: "Email" }), _jsx("input", { id: "email", name: "email", type: "email", required: true, className: "rounded border border-black/10 px-3 py-2" })] }), _jsxs("div", { className: "grid gap-1", children: [_jsx("label", { htmlFor: "phone", className: "text-sm", children: "Phone" }), _jsx("input", { id: "phone", name: "phone", type: "tel", className: "rounded border border-black/10 px-3 py-2" })] }), _jsxs("div", { className: "grid gap-1", children: [_jsx("label", { htmlFor: "method", className: "text-sm", children: "Preferred Contact" }), _jsxs("select", { id: "method", name: "method", className: "rounded border border-black/10 px-3 py-2", children: [_jsx("option", { children: "Phone" }), _jsx("option", { children: "Email" })] })] }), _jsxs("div", { className: "md:col-span-2 grid gap-1", children: [_jsx("label", { htmlFor: "message", className: "text-sm", children: "Message" }), _jsx("textarea", { id: "message", name: "message", rows: 5, required: true, className: "rounded border border-black/10 px-3 py-2" })] }), _jsxs("div", { className: "md:col-span-2 flex items-center gap-3", children: [_jsx("button", { className: "btn btn-accent", type: "submit", disabled: submitting, "data-cta": "contact-submit", children: submitting ? 'Sending…' : 'Send Message' }), status === 'success' && _jsx("span", { role: "status", className: "text-sm text-green-700", children: "Message sent! We\u2019ll be in touch." }), status === 'error' && _jsx("span", { role: "status", className: "text-sm text-red-700", children: "Something went wrong. Please try again." })] })] }) }));
};
