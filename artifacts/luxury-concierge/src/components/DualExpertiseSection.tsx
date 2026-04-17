import { motion } from "framer-motion";
import { Home, Settings } from "lucide-react";

export default function DualExpertiseSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section id="expertise" className="bg-[#F5F5F5] py-16 galaxy:py-20 md:py-28 lg:py-32">
      <div className="container mx-auto px-4 galaxy:px-5 md:px-12">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 flex flex-col items-center md:mb-20"
        >
          <motion.h2 variants={itemVariants} className="mb-4 text-center font-cinzel text-3xl uppercase tracking-[0.2em] text-gold galaxy:text-4xl iphone-max:tracking-widest md:mb-6 md:text-4xl">
            Double expertise
          </motion.h2>
          <motion.div variants={itemVariants} className="w-16 h-[1px] bg-gold/50" />
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-6 galaxy:gap-8 md:grid-cols-2 md:gap-10"
        >
          {/* Card 1 */}
          <motion.div variants={itemVariants} className="group border border-gold/30 bg-[#233428] p-6 transition-colors duration-500 galaxy:p-8 md:p-12 hover:border-gold/80">
            <Home className="text-gold w-12 h-12 mb-8" strokeWidth={1} />
            <h3 className="font-cinzel text-2xl text-white mb-4 group-hover:text-gold transition-colors duration-300">Excellence architecturale</h3>
            <p className="font-lato text-white/60 leading-relaxed font-light">
              Nous sublimions votre vision esthétique par une restauration patrimoniale exigeante et le soin apporté aux matériaux nobles. Chaque espace est traité comme une œuvre : son caractère historique est préservé tout en intégrant des raffinements contemporains discrets.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div variants={itemVariants} className="group border border-gold/30 bg-[#233428] p-6 transition-colors duration-500 galaxy:p-8 md:p-12 hover:border-gold/80">
            <Settings className="text-gold w-12 h-12 mb-8" strokeWidth={1} />
            <h3 className="font-cinzel text-2xl text-white mb-4 group-hover:text-gold transition-colors duration-300">Maîtrise opérationnelle</h3>
            <p className="font-lato text-white/60 leading-relaxed font-light">
              La rigueur technique au service d’une gestion d’actifs millimétrée. Notre division opérationnelle veille à ce que les systèmes « invisibles » — de l’enveloppe du bâtiment aux équipements techniques — fonctionnent sans faille, pour protéger votre investissement sur le long terme.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
