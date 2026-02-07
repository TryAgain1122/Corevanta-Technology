'use client';

import { STATS } from "@/libs/data";
import StatCard from "./StatCard";

const StatsSection = () => {
  return (
   <section className="relative z-[1] bg-[rgba(20,70,120,0.5)] px-[5%] py-16"> 
    <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
      {STATS.map((stat, index) => (
        <StatCard 
          key={index}
          numericValue={stat.numericValue}
          suffix={stat.suffix}
          label={stat.label}
          delay={index * 100}
        />
      ))}
    </div>
   </section>
  )
}

export default StatsSection
