'use client'

import { useEffect, useState } from "react";

interface AnimatedNumberProps {
    target: number;
    suffix: string;
    isVisible: boolean;
}
const AnimatedNumber = ({ target, suffix, isVisible }: AnimatedNumberProps) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isVisible || target === 0) return;
        let start: number | null = null;
        const duration = 2000;

        const step = (timestamp: number) => {
            if (!start) start = timestamp;
            const progress = Math.min((timestamp - start) / duration, 1);
            const eased = 1 - (1 - progress) * (1 - progress);
            setCount(Math.floor(eased * target));
            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                setCount(target);
            }
        };
        requestAnimationFrame(step);
    }, [isVisible, target])

    if (target === 0) return <span></span>;
    return (
        <span>
            {count}
            {suffix}
        </span>
    )
}

export default AnimatedNumber
