'use client';

import { GradientButton } from "../ui/GradientButton";

const HeroSection = () => {
    return (
        <section
            id="home"
            className="relative z-[1] min-h-screen flex flex-col md:flex-row items-center justify-between px-[5%] pt-32 pb-16"
        >
            <div className="flex-1 max-w-[600px] animate-fade-in-left">
                <h1 className="text-[2.5rem] md:text-[4rem] font-bold leading-[1.2] mb-4">
                    <span className="text-gradient">COREVANTA</span>
                    <br />
                    <span className="text-white">TECHNOLOGIES</span>
                </h1>
                <p className="text-teal text-[1.3rem] font-semibold mb-3">
                    Built for Growth. Designed to Scale.
                </p>
                <p className="text-white/80 text-[1.1rem] leading-relaxed mb-8 max-w-lg">
                    We build strong digital foundations that give your business a
                    competitive edge. From web development to scalable cloud solutions, we
                    transform your vision into reality.
                </p>
                <div className="flex flex-wrap gap-4">
                    <GradientButton variant="primary">Start Your Project</GradientButton>
                    <GradientButton variant="secondary">View Portfolio</GradientButton>
                </div>
            </div>

            {/* Right 3d Style Visual */}
            <div className="flex-1 flex items-center justify-center animate-fade-in-right mt-16 md:mt-0">
                {/* Right ring - 1 outermost  */}
                <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px]">
                    <div
                        className="absolute border-[3px] border-teal rounded-full animate-spin-slow opacity-30"
                        style={{
                            width: "80%",
                            height: "80%",
                            top: "10%",
                            left: "10%"
                        }}
                    />

                    {/* RIng 2 - gold reverse */}
                    <div
                        className="absolute border-[3px] border-gold rounded-full animate-spin-reverse opacity-40"
                        style={{
                            width: "60%",
                            height: "60%",
                            top: "20%",
                            left: "20%"
                        }}
                    />
                    {/* Ring 3 - inner */}
                    <div
                        className="absolute border-[3px] border-gold rounded-full animate-spin-reverse opacity-40"
                        style={{
                            width: "40%",
                            height: "40%",
                            top: "30%",
                            left: "30%"
                        }}
                    />

                    {/* Central Core */}
                    <div
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                       w-28 h-28 rounded-[20px] border-4 border-gold
                       bg-deep-blue flex items-center justify-center
                       animate-glow shadow-[0_0_50px_rgba(255,215,0,0.5)]"
                    >
                        <span className="text-gradient text-[1.8rem] font-bold">CV</span>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HeroSection
