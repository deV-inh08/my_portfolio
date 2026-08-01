'use client'
import React, { useEffect } from 'react'

const SmoothScrollProvider = ({ children }: { children: React.ReactNode }) => {
    useEffect(() => {
        // Chỉ dùng ScrollSmoother trên desktop, nên trì hoãn tải gsap khỏi bundle chính
        // để mobile không phải tải thư viện không dùng tới.
        if (!window.matchMedia('(min-width: 768px)').matches) return;

        let cleanup: (() => void) | undefined;
        let cancelled = false;

        Promise.all([
            import('gsap'),
            import('gsap/ScrollTrigger'),
            import('gsap/ScrollSmoother'),
        ]).then(([{ default: gsap }, { ScrollTrigger }, { ScrollSmoother }]) => {
            if (cancelled) return;
            gsap.registerPlugin(ScrollTrigger, ScrollSmoother);
            const smoother = ScrollSmoother.create({
                wrapper: '#smooth-wrapper',
                content: '#smooth-content',
                smooth: 0.6,
                effects: false,
            });
            cleanup = () => smoother.kill();
        });

        return () => {
            cancelled = true;
            cleanup?.();
        };
    }, []);

    return (
        <div id='smooth-wrapper'>
            <div className='relative' id='smooth-content'>
                {children}
            </div>
        </div>
    )
}

export default SmoothScrollProvider
