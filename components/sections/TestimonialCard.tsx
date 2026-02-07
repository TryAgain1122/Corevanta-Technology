'use client';

import { useScrollReveal } from "@/hooks/useScrollReveal";

interface WhyChooseCardProps {
  icon: string;
  title: string;
  description: string;
  delay: number;
}

const WhyChooseCard = ({ icon, title, description, delay }: WhyChooseCardProps) => {
  const { setRef, isVisible } = useScrollReveal();

  return (
    <div
      ref={setRef}
      className={`card-shimmer relative p-8 rounded-[20px]
                  bg-[rgba(20,70,120,0.4)] border-2 border-teal/20
                  hover:-translate-y-4 hover:border-teal
                  hover:shadow-[0_15px_40px_rgba(46,196,182,0.4)]
                  transition-all duration-400
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[30px]"}`}
      style={{ transitionDelay: `${delay}ms`, transitionDuration: "600ms" }}
    >
      <div className="w-[60px] h-[60px] rounded-[15px] btn-gradient flex items-center justify-center text-[1.8rem] mb-5">
        {icon}
      </div>
      <h3 className="text-gold text-[1.3rem] font-semibold mb-3">{title}</h3>
      <p className="text-white/80 leading-[1.8]">{description}</p>
    </div>
  );
};

export default WhyChooseCard;
