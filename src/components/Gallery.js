import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export const Gallery = ({ images }) => {
    const [index, setIndex] = useState(0);
    const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
    const next = () => setIndex((i) => (i + 1) % images.length);
    return (_jsxs("div", { className: "relative", children: [_jsx("div", { className: "aspect-[16/9] overflow-hidden rounded-lg", children: _jsx("img", { src: images[index], alt: `Photo ${index + 1}`, className: "h-full w-full object-cover" }) }), images.length > 1 && (_jsxs(_Fragment, { children: [_jsx("button", { "aria-label": "Previous image", className: "absolute left-2 top-1/2 -translate-y-1/2 btn", onClick: prev, children: "\u2039" }), _jsx("button", { "aria-label": "Next image", className: "absolute right-2 top-1/2 -translate-y-1/2 btn", onClick: next, children: "\u203A" })] })), images.length > 1 && (_jsx("div", { className: "mt-2 flex gap-2 overflow-auto", children: images.map((src, i) => (_jsx("button", { "aria-label": `Go to image ${i + 1}`, onClick: () => setIndex(i), className: `h-16 w-24 flex-none overflow-hidden rounded ring-2 ${i === index ? 'ring-accent' : 'ring-transparent'}`, children: _jsx("img", { src: src, alt: "Thumbnail", className: "h-full w-full object-cover", loading: "lazy" }) }, src))) }))] }));
};
