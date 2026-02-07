import { WHY_CHOOSE_US } from "@/libs/data";
import WhyChooseCard from "./TestimonialCard";

const WhyChooseSection = () => {
  return (
    <section className="relative z-[1] px-[5%] py-24">
      <h2 className="text-center text-[3rem] font-bold text-gradient mb-3">
        Why Choose Us
      </h2>
      <p className="text-center text-[1.2rem] text-white/70 mb-16">
        What sets Corevanta apart from the rest
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {WHY_CHOOSE_US.map((item, index) => (
          <WhyChooseCard
            key={item.title}
            {...item}
            delay={index * 100}
          />
        ))}
      </div>
    </section>
  );
};

export default WhyChooseSection;
