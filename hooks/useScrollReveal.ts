'use client'

import { useCallback, useEffect, useRef, useState } from "react";

interface  UseScrollRevealOptions {
    threshold?: number;
    rootMargin?: string;
}
export function useScrollReveal(options: UseScrollRevealOptions = {}) {
    const { threshold= 0.1, rootMargin = "0px 0px -100px 0px" } = options;
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef<HTMLDivElement | null>(null);

    const setRef = useCallback((node: HTMLDivElement | null) => {
        elementRef.current = node;
    },[]);

    useEffect(() => {
        const element  = elementRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(element);
            }
        },
        {threshold, rootMargin}
    );

    observer.observe(element);
    return () => observer.disconnect();
    },[threshold, rootMargin]);

    return { setRef, isVisible}
}