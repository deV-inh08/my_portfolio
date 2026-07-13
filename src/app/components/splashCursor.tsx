"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const SplashCursor = dynamic(() => import("@/app/components/nurui/splash-cursor"), {
    ssr: false,
});

const SplashCursorDemo = () => {
    const [enabled, setEnabled] = useState(false);

    useEffect(() => {
        const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        setEnabled(hasFinePointer && !prefersReducedMotion);
    }, []);

    if (!enabled) return null;

    return <SplashCursor SIM_RESOLUTION={96} DYE_RESOLUTION={720} />;
};

export default SplashCursorDemo;
