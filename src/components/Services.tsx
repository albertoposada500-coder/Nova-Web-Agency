import { motion } from 'framer-motion';
import { services } from '@/lib/data';
import SectionHeader from '@/components/SectionHeader';
import ServiceArt from '@/components/ServiceArt';

export default function Services() {
  return (
    <section id="servicios" className="sv-sec relative section-padding overflow-hidden bg-white">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-secondary-500/4 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primary-500/4 rounded-full blur-[150px]" />

      <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          eyebrow="03 — Servicios"
          title={<>Lo que <span className="accent-word">hacemos</span></>}
          subtitle="Seis frentes, un mismo objetivo: que tu negocio funcione mejor en internet."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: (idx % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="sv-card"
            >
              <div className="flex flex-col p-5">
                {/* Ilustración animada del servicio */}
                <ServiceArt icon={service.icon} className="h-40" />

                {/* Número + título */}
                <div className="mt-5 flex items-baseline gap-3">
                  <span className="text-sm font-bold text-[#ff7a45]">0{idx + 1}</span>
                  <h3 className="text-xl font-bold leading-tight tracking-tight text-white">{service.title}</h3>
                </div>

                {/* Frase corta */}
                <p className="mt-3 text-[15px] leading-relaxed text-[#d5dde6]">{service.lead}</p>

                {/* Características */}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="sv-chip">{feature}</li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
