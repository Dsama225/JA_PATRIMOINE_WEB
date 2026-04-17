import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section id="contact" className="bg-[#1B2A20] py-16 galaxy:py-20 md:py-28 lg:py-32">
      <div className="container mx-auto max-w-4xl px-4 galaxy:px-5 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-10 flex flex-col items-center text-center md:mb-16"
        >
          <h2 className="mb-4 px-1 text-balance font-cinzel text-2xl uppercase leading-snug tracking-[0.12em] text-gold galaxy:text-3xl galaxy:tracking-[0.18em] iphone:text-[clamp(1.75rem,4.5vw,2.25rem)] iphone-max:tracking-[0.2em] md:mb-6 md:text-5xl md:tracking-widest">
            Entamer votre consultation privée
          </h2>
          <p className="max-w-xl px-1 font-lato text-sm font-light leading-relaxed text-white/60 iphone:text-base md:text-base">
            Nous vous invitons à échanger sur la préservation et la valorisation de vos actifs patrimoniaux avec nos consultants seniors.
          </p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col gap-6 border border-white/10 bg-white/[0.02] p-5 galaxy:gap-8 galaxy:p-6 md:p-12"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex flex-col gap-2">
              <label className="font-montserrat text-xs uppercase tracking-widest text-white/50">Nom complet</label>
              <input type="text" className="bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors font-lato font-light" placeholder="Monsieur / Madame…" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-montserrat text-xs uppercase tracking-widest text-white/50">Adresse e-mail</label>
              <input type="email" className="bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors font-lato font-light" placeholder="Votre adresse e-mail…" />
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="font-montserrat text-xs uppercase tracking-widest text-white/50">Message</label>
            <textarea rows={4} className="bg-transparent border-b border-white/20 px-0 py-3 text-white focus:outline-none focus:border-gold transition-colors font-lato font-light resize-none" placeholder="Précisez votre bien ou vos besoins…" />
          </div>

          <button
            type="submit"
            className="mt-2 self-center border border-gold px-8 py-3 font-montserrat text-xs uppercase tracking-widest text-gold transition-all duration-500 hover:bg-gold hover:text-black galaxy:px-10 galaxy:py-3.5 md:mt-4 md:px-12 md:py-4 md:text-sm"
          >
            Envoyer la demande
          </button>
        </motion.form>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="font-montserrat text-sm tracking-widest text-white/40 uppercase">
            Abidjan-lagune , Côte d’Ivoire
          </p>
        </motion.div>
      </div>
    </section>
  );
}
