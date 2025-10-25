import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const BadgeRow = () => (_jsx("div", { className: "container -mt-10 relative z-10", children: _jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3", children: [_jsx(Badge, { children: "Licensed & Insured" }), _jsx(Badge, { children: "Serving Since 2012" }), _jsx(Badge, { children: "Local Experts" })] }) }));
const Badge = ({ children }) => (_jsx("div", { className: "rounded-md bg-white shadow-sm ring-1 ring-black/5 px-4 py-3 text-center text-sm font-medium text-primary", children: children }));
