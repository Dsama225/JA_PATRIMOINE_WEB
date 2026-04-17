import { motion } from "framer-motion";
import { Shield, TrendingUp, Lock } from "lucide-react";

export default function CorporateSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="border-y border-white/5 bg-[#162219] py-16 galaxy:py-20 md:py-28 lg:py-32">
      <div className="container mx-auto px-4 galaxy:px-5 md:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="lg:col-span-4"
          >
            <h2 className="mb-6 font-cinzel text-3xl uppercase leading-tight tracking-[0.15em] text-gold galaxy:text-4xl iphone-max:tracking-widest lg:mb-8 lg:text-5xl">
              Un investissement <br />
              dans l’héritage
            </h2>
            <blockquote className="border-l-2 border-gold/50 py-2 pl-4 galaxy:pl-6">
              <p className="font-lato text-base font-light italic leading-relaxed text-white/60 iphone:text-lg lg:text-xl">
                « Nos propriétés ne sont pas de simples actifs : ce sont des legs. Atelier Patrimoine veille à ce que leur valeur prospère au rythme de leur histoire. »
              </p>
            </blockquote>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid gap-6 galaxy:gap-8 md:grid-cols-3 md:gap-8 lg:col-span-8"
          >
            <motion.div variants={itemVariants} className="p-4 galaxy:p-6 md:p-8">
              <Shield className="text-gold w-12 h-12 mb-6" strokeWidth={1} />
              <h3 className="font-cinzel text-xl text-white mb-4">Optimisation des coûts</h3>
              <p className="font-lato text-sm text-white/50 font-light leading-relaxed">
                Une supervision stratégique limite la dépréciation et supprime les dépenses d’entretien superflues, en protégeant votre résultat.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="p-4 galaxy:p-6 md:p-8">
              <TrendingUp className="text-gold w-12 h-12 mb-6" strokeWidth={1} />
              <h3 className="font-cinzel text-xl text-white mb-4">Valeur du patrimoine</h3>
              <p className="font-lato text-sm text-white/50 font-light leading-relaxed">
                Une préservation méticuleuse se traduit par une valeur de marché renforcée et par le prestige du portefeuille.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="p-4 galaxy:p-6 md:p-8">
              <Lock className="text-gold w-12 h-12 mb-6" strokeWidth={1} />
              <h3 className="font-cinzel text-xl text-white mb-4">Confidentialité</h3>
              <p className="font-lato text-sm text-white/50 font-light leading-relaxed">
                Discrétion absolue sur l’ensemble des opérations. Nous intervenons dans le silence, en respectant l’intimité des propriétaires les plus exigeants.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
