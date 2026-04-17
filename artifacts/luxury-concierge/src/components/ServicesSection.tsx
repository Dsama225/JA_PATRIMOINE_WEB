import { motion } from "framer-motion";
import { Sparkles, Settings2, Leaf } from "lucide-react";

export default function ServicesSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const services = [
    {
      title: "Pôle signature",
      icon: <Sparkles className="text-gold w-10 h-10 mb-6" strokeWidth={1} />,
      desc: "Restauration impeccable des matériaux nobles. Du bois centenaire au marbre rare, nos artisans redonnent vie au mobilier de luxe et aux surfaces d’exception.",
    },
    {
      title: "Pôle technique",
      icon: <Settings2 className="text-gold w-10 h-10 mb-6" strokeWidth={1} />,
      desc: "Pilotage précis des installations CVC, électriques et sanitaires. Nous veillons à ce que les réseaux discrets de votre propriété fonctionnent avec une fiabilité absolue.",
    },
    {
      title: "Pôle environnement",
      icon: <Leaf className="text-gold w-10 h-10 mb-6" strokeWidth={1} />,
      desc: "Mise en valeur des espaces extérieurs : paysagement sur mesure, entretien des piscines et intégrations solaires durables, pour préserver votre cadre de vie.",
    },
  ];

  return (
    <section id="services" className="bg-[#1B2A20] py-16 galaxy:py-20 md:py-28 lg:py-32">
      <div className="container mx-auto px-4 galaxy:px-5 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 flex flex-col items-center text-center md:mb-20"
        >
          <h2 className="mb-4 font-cinzel text-3xl uppercase tracking-[0.2em] text-white galaxy:text-4xl iphone-max:tracking-widest md:mb-6 md:text-4xl">
            Nos prestations
          </h2>
          <div className="w-16 h-[1px] bg-gold" />
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 galaxy:gap-8 md:grid-cols-3 md:gap-8"
        >
          {services.map((service, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="group relative flex flex-col items-center border border-gold/20 bg-white/[0.04] p-6 text-center backdrop-blur-xl transition-all duration-500 galaxy:p-8 md:p-10 hover:border-gold/50"
            >
              {service.icon}
              <h3 className="font-cinzel text-xl text-white mb-4 group-hover:text-gold transition-colors duration-300">{service.title}</h3>
              <p className="font-lato text-white/60 font-light leading-relaxed mb-6">
                {service.desc}
              </p>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-gold group-hover:w-1/2 transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
