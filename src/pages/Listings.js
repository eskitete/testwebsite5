import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState, useEffect } from 'react';
import { LISTINGS } from '@/data/listings';
import { FilterBar } from '@/components/FilterBar';
import { ListingCard } from '@/components/ListingCard';
import { SEO } from '@/components/SEO';
import { useSearchParams } from 'react-router-dom';
export default function ListingsPage() {
    const [params, setParams] = useSearchParams();
    const [q, setQ] = useState(params.get('q') ?? '');
    const [beds, setBeds] = useState(params.get('beds') ?? '');
    const [baths, setBaths] = useState(params.get('baths') ?? '');
    const [type, setType] = useState(params.get('type') ?? '');
    const [sort, setSort] = useState(params.get('sort') ?? 'price-asc');
    const [max, setMax] = useState(params.get('max') ?? '');
    useEffect(() => {
        const p = new URLSearchParams();
        if (q)
            p.set('q', q);
        if (beds)
            p.set('beds', beds);
        if (baths)
            p.set('baths', baths);
        if (type)
            p.set('type', type);
        if (sort)
            p.set('sort', sort);
        if (max)
            p.set('max', max);
        setParams(p, { replace: true });
    }, [q, beds, baths, type, sort, max, setParams]);
    const filtered = useMemo(() => {
        let out = LISTINGS.slice();
        if (q)
            out = out.filter(l => `${l.city} ${l.zip}`.toLowerCase().includes(q.toLowerCase()));
        if (beds)
            out = out.filter(l => l.beds >= Number(beds));
        if (baths)
            out = out.filter(l => l.baths >= Number(baths));
        if (type)
            out = out.filter(l => l.type === type);
        if (max)
            out = out.filter(l => l.price <= Number(max));
        switch (sort) {
            case 'price-desc':
                out.sort((a, b) => b.price - a.price);
                break;
            case 'beds-desc':
                out.sort((a, b) => b.beds - a.beds);
                break;
            case 'baths-desc':
                out.sort((a, b) => b.baths - a.baths);
                break;
            default:
                out.sort((a, b) => a.price - b.price);
                break;
        }
        return out;
    }, [q, beds, baths, type, sort, max]);
    return (_jsxs("main", { className: "container my-8", children: [_jsx(SEO, { title: "Listings", description: "Browse available homes. Filter by price, beds, baths, and type." }), _jsx("h1", { className: "text-3xl font-heading", children: "Listings" }), _jsx("div", { className: "mt-4", children: _jsx(FilterBar, { q: q, beds: beds, baths: baths, type: type, sort: sort, max: max, onChange: (u) => {
                        if ('q' in u)
                            setQ(u.q ?? '');
                        if ('beds' in u)
                            setBeds(u.beds ?? '');
                        if ('baths' in u)
                            setBaths(u.baths ?? '');
                        if ('type' in u)
                            setType(u.type ?? '');
                        if ('sort' in u)
                            setSort(u.sort ?? 'price-asc');
                        if ('max' in u)
                            setMax(u.max ?? '');
                    } }) }), _jsxs("p", { className: "mt-3 text-sm text-primary/70", children: ["Showing ", filtered.length, " ", filtered.length === 1 ? 'home' : 'homes'] }), _jsx("div", { className: "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: filtered.map(l => _jsx(ListingCard, { listing: l }, l.id)) })] }));
}
