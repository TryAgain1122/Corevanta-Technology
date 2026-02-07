'use client';

import { useScrollReveal } from "@/hooks/useScrollReveal";

const MissionVisionSection = () => {
  const { setRef: setMissionRef, isVisible: isMissionVisible } = useScrollReveal();
  const { setRef: setVisionRef, isVisible: isVisionVisible } = useScrollReveal();

  return (
    <section className="relative z-[1] px-[5%] py-24">
      <h2 className="text-center text-[3rem] font-bold text-gradient mb-3">
        Our Purpose
      </h2>
      <p className="text-center text-[1.2rem] text-white/70 mb-16">
        Driven by a clear mission and a bold vision
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Mission */}
        <div
          ref={setMissionRef}
          className={`card-shimmer relative p-10 rounded-[20px]
                      bg-[rgba(20,70,120,0.4)] border-2 border-teal/20
                      hover:border-teal
                      hover:shadow-[0_15px_40px_rgba(46,196,182,0.4)]
                      transition-all duration-400
                      ${isMissionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[30px]"}`}
          style={{ transitionDuration: "600ms" }}
        >
          <div className="w-[60px] h-[60px] rounded-[15px] btn-gradient flex items-center justify-center text-[1.8rem] mb-5">
            &#127919;
          </div>
          <h3 className="text-gold text-[1.4rem] font-semibold mb-4">
            Mission
          </h3>
          <p className="text-white/80 leading-[1.8]">
            To design and develop secure, scalable, and high-performance websites
            and mobile applications that transform ideas into impactful digital
            solutions. We partner with startups and enterprises alike to drive
            growth, efficiency, and innovation through cutting-edge technology and
            thoughtful design.
          </p>
        </div>

        {/* Vision */}
        <div
          ref={setVisionRef}
          className={`card-shimmer relative p-10 rounded-[20px]
                      bg-[rgba(20,70,120,0.4)] border-2 border-teal/20
                      hover:border-teal
                      hover:shadow-[0_15px_40px_rgba(46,196,182,0.4)]
                      transition-all duration-400
                      ${isVisionVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[30px]"}`}
          style={{ transitionDelay: "150ms", transitionDuration: "600ms" }}
        >
          <div className="w-[60px] h-[60px] rounded-[15px] btn-gradient flex items-center justify-center text-[1.8rem] mb-5">
            &#128301;
          </div>
          <h3 className="text-gold text-[1.4rem] font-semibold mb-4">
            Vision
          </h3>
          <p className="text-white/80 leading-[1.8]">
            To become a trusted global technology partner, shaping the future of
            digital experiences by delivering innovative, reliable, and
            user-focused solutions that empower businesses to thrive in an
            ever-evolving digital landscape.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;
