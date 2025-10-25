import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';
export function useParallax(intensity = 0.2) {
    const ref = useRef(null);
    const reduced = usePrefersReducedMotion();
    useEffect(() => {
        if (reduced)
            return;
        const el = ref.current;
        if (!el)
            return;
        let frame = 0;
        const onScroll = () => {
            if (frame)
                return;
            frame = requestAnimationFrame(() => {
                const y = window.scrollY * intensity;
                el.style.transform = `translate3d(0, ${y}px, 0)`;
                frame = 0;
            });
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [intensity, reduced]);
    return ref;
}
