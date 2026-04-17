import { Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#111a14] py-8 pb-[max(2rem,env(safe-area-inset-bottom,0px))] pt-8 galaxy:py-10 md:py-12">
      <div className="container mx-auto px-4 galaxy:px-5 md:px-12">
        <div className="flex flex-col items-center gap-6 md:grid md:grid-cols-[1fr_auto_1fr] md:items-start md:gap-4">
          <div className="text-center font-cinzel text-base tracking-[0.2em] text-gold galaxy:text-lg md:justify-self-start md:text-left md:tracking-widest">
            ATELIER PATRIMOINE
          </div>

          <div className="flex flex-col items-center gap-3 text-center md:justify-self-center">
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <a href="#" className="font-lato text-xs text-white/40 transition-colors hover:text-gold">Mentions légales</a>
              <a href="#" className="font-lato text-xs text-white/40 transition-colors hover:text-gold">Politique de confidentialité</a>
            </div>
            <p className="mx-0 text-center font-lato text-xs text-white/50">&copy; {currentYear} by David Agouassi</p>
          </div>

          <div className="flex gap-4 md:justify-self-end">
            <a href="#" className="text-white/40 transition-colors hover:text-gold">
              <Instagram size={18} strokeWidth={1} />
            </a>
            <a href="#" className="text-white/40 transition-colors hover:text-gold">
              <Linkedin size={18} strokeWidth={1} />
            </a>
            <a href="#" className="text-white/40 transition-colors hover:text-gold">
              <Twitter size={18} strokeWidth={1} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
