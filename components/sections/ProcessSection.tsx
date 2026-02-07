'use client';

import { PROCESS_STEPS } from "@/libs/data";
import StepCard from "./StepCard";

const ProcessSection = () => {
  return (
    <section id="process" className="relative z-[1] px-[5%] py-24 bg-[rgba(20,70,120,0.3)]">
        <h2 className="text-center text-[3rem] font-bold text-gradient mb-3">
            Our Process
        </h2>
        <p className="text-center text-[1.2rem] text-white/70 mb-16">
            A proven methodology that delivers results
        </p>

        <div className="max-w-[1000px] mx-auto relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-timeline rounded-full"/>
            {PROCESS_STEPS.map((step, index) => (
                <StepCard key={step.number} step={step} isEven={index % 2 === 1}/>
            ))}
        </div>
    </section>
  )
}

export default ProcessSection
