import { jsxs as _jsxs } from "react/jsx-runtime";
export const TestimonialCard = ({ quote, author, location }) => (_jsxs("blockquote", { className: "card p-5", children: [_jsxs("p", { className: "text-primary/90", children: ["\u201C", quote, "\u201D"] }), _jsxs("footer", { className: "mt-3 text-sm text-primary/70", children: ["\u2014 ", author, location ? `, ${location}` : ''] })] }));
