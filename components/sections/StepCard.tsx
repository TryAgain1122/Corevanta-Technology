'use client';

import { useScrollReveal } from "@/hooks/useScrollReveal";
import { PROCESS_STEPS } from "@/libs/data";

interface StepCardProps {
    step: (typeof PROCESS_STEPS)[0];
    isEven: boolean;
}
const StepCard = ({ step, isEven }: StepCardProps) => {
    const { setRef, isVisible } = useScrollReveal();
  return (
    <div 
        ref={setRef}
        className={`relative flex items-start mb-16
            ${isEven ? "flex-row-reverse" : "flex-row"}    
            ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[30px]"}
            transition-all duration-600 ease-out`}
        >
      <div className={`flex-1 p-6 rounded-[15px] border-2 border-teal/30
                       bg-[rgba(13,59,102,0.6)]
                       hover:scale-105 hover:border-teal
                       hover:shadow-[0_10px_30px_rgba(46,196,102,0.3)]
                       transition-all duration-300
                       ${isEven ? "ml-8" : "mr-8"}
        `}>
            <h3 className="text-gold text-[1.4rem] font-semibold mb-3">{step.title}</h3>
            <p className="text-white/80 leading-[1.8]">{step.description}</p>
            <div className="flex-1" />
            <div
                className="absolute left-1/2 -translate-x-1/2 z-[2]
                           w-[50px] h-[50px] rounded-full btn-gradient
                           flex items-center justify-center
                           text-deep-blue text-[1.4rem] font-bold
                           shadow-md"
            >{step.number}</div>
        </div>
    </div>
  )
}

export default StepCard
