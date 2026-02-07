'use client';

import { useScrollReveal } from "@/hooks/useScrollReveal";

const AboutSection = () => {
  const { setRef, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      className="relative z-[1] px-[5%] py-24"
    >
      <div
        ref={setRef}
        className={`max-w-4xl mx-auto text-center
                    ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[30px]"}
                    transition-all duration-700 ease-out`}
      >
        <h2 className="text-[3rem] font-bold text-gradient mb-3">
          Who We Are
        </h2>
        <p className="text-[1.2rem] text-white/70 mb-8">
          Your trusted technology partner
        </p>
        <p className="text-white/80 text-[1.1rem] leading-[1.8] max-w-3xl mx-auto">
          Corevanta Technologies specializes in designing and developing secure,
          scalable, and high-performance websites and mobile applications. We work
          with startups, SMEs, online sellers, and enterprises to create digital
          solutions that drive growth, efficiency, and innovation. Our approach
          combines modern technology, thoughtful design, and a strong focus on
          long-term scalability.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
