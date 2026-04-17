import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#1B2A20] to-[#233428] pt-[calc(3.75rem+env(safe-area-inset-top,0px))] pb-10 md:pt-[calc(5.25rem+env(safe-area-inset-top,0px))] md:pb-16 short-viewport:pt-[calc(3.25rem+env(safe-area-inset-top,0px))] short-viewport:pb-6">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero-bg.png')" }}
      />

      {/* Grid overlay — cell size scales with common phone CSS widths */}
      <div className="absolute inset-0 z-10 bg-[linear-gradient(rgba(212,175,55,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.1)_1px,transparent_1px)] opacity-10 bg-[length:72px_72px] galaxy:bg-[length:80px_80px] iphone:bg-[length:90px_90px] iphone-max:bg-[length:100px_100px]" />

      <div className="relative z-20 mx-auto flex w-full max-w-[min(100%,42rem)] flex-col items-center px-4 text-center galaxy:px-5 iphone:px-6 iphone-max:max-w-[min(100%,48rem)] md:container md:max-w-none md:px-12">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          className="mb-4 font-cinzel text-[clamp(1.5rem,6.5vw,2.75rem)] uppercase leading-[1.15] tracking-[0.12em] text-white galaxy:text-[clamp(1.65rem,6vw,3rem)] galaxy:tracking-[0.14em] ultra:tracking-[0.15em] iphone:text-[clamp(1.85rem,5.5vw,3.25rem)] iphone:tracking-[0.16em] iphone-pro:text-[clamp(1.9rem,5.2vw,3.35rem)] iphone-max:text-[clamp(2rem,4.2vw,3.5rem)] iphone-max-pro:tracking-[0.18em] md:mb-6 md:text-7xl md:tracking-[0.2em] short-viewport:mb-3 short-viewport:text-[clamp(1.35rem,6vw,2.5rem)]"
        >
          L’art de la préservation
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
          className="mb-8 max-w-2xl px-1 font-lato text-base font-light leading-relaxed text-white/70 galaxy:text-lg iphone:text-lg iphone-pro:text-xl md:mb-12 md:text-2xl short-viewport:mb-5 short-viewport:text-sm"
        >
          Préserver et valoriser votre patrimoine immobilier et mobilier.
        </motion.p>

        <motion.a
          href="#contact"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="border border-gold px-5 py-2.5 text-center font-montserrat text-[10px] uppercase leading-snug tracking-widest text-gold transition-all duration-500 hover:bg-gold hover:text-black galaxy:px-6 galaxy:py-3 galaxy:text-xs iphone:text-xs md:px-8 md:py-3 md:text-sm short-viewport:px-4 short-viewport:py-2"
        >
          <span className="iphone-max:hidden">Consultation privée</span>
          <span className="hidden iphone-max:inline">Demander une consultation privée</span>
        </motion.a>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 1.2, ease: "easeInOut" }}
          className="mt-10 h-px w-20 bg-gold galaxy:mt-12 galaxy:w-24 md:mt-16 short-viewport:mt-6"
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="pointer-events-none absolute bottom-[max(1rem,env(safe-area-inset-bottom,0px))] left-1/2 z-20 -translate-x-1/2 short-viewport:bottom-2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="h-7 w-7 text-gold md:h-8 md:w-8" strokeWidth={1} />
        </motion.div>
      </motion.div>
    </section>
  );
}
