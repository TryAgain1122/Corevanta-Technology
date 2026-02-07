'use client'

import { useScrollReveal } from "@/hooks/useScrollReveal";
import AnimatedNumber from "./AnimatedNumber";

interface StatCardProps {
    numericValue: number;
    suffix: string;
    label: string;
    delay: number
}
const StatCard = ({ numericValue, suffix, label, delay}: StatCardProps) => {
  const { setRef, isVisible} = useScrollReveal();
  return (
     <div
      ref={setRef}
      className={`text-center p-8 rounded-[15px] border-2 border-transparent
                  bg-[rgba(13,59,102,0.6)]
                  hover:-translate-y-2.5 hover:border-teal
                  hover:shadow-[0_10px_30px_rgba(46,196,182,0.3)]
                  transition-all duration-300
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[30px]"}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-[3rem] font-bold text-gold mb-2">
        <AnimatedNumber
          target={numericValue}
          suffix={suffix}
          isVisible={isVisible}
        />
      </div>
      <div className="text-[1.1rem] text-white/80">{label}</div>
    </div>
  )
}

export default StatCard
