import { SERVICES } from '@/libs/data'
import ServiceCard from './ServiceCard'

const ServicesSections = () => {
  return (
    <section id="services" className='relative z-[1] px-[5%] py-24'>
        <h2 className='text-center text-[3rem] font-bold text-gradient mb-3'>
            Our Services
        </h2>
        <p className='text-center text-[1.2rem] text-white/70 mb-16'>
            Comprehensive solutions for your digital transformation.
        </p>

        <div className='max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {SERVICES.map((service, index) => (
                <ServiceCard 
                    key={service.title}
                    {...service}
                    delay={index * 100}
                />
            ))}
        </div>
    </section>
  )
}

export default ServicesSections
