import { motion, useScroll } from "framer-motion";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navLinks = [
  { label: "Prestations", href: "#services" },
  { label: "Expertise", href: "#expertise" },
  { label: "Galerie", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 pt-[env(safe-area-inset-top,0px)] ${
        isScrolled
          ? "bg-[#1B2A20]/80 backdrop-blur-xl border-b border-[#D4AF37]/20 py-3 galaxy:py-4"
          : "bg-transparent py-4 galaxy:py-6"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between gap-3 px-[max(1rem,env(safe-area-inset-left,0px),env(safe-area-inset-right,0px))] md:px-12">
        <Link
          href="/"
          className="font-cinzel text-gold min-w-0 shrink text-base tracking-[0.2em] galaxy:text-lg iphone:text-xl md:text-2xl md:tracking-widest"
        >
          <span className="hidden min-[340px]:inline">ATELIER PATRIMOINE</span>
          <span className="min-[340px]:hidden">ATELIER</span>
        </Link>

        <div className="hidden items-center space-x-10 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-montserrat text-xs uppercase tracking-widest text-white/60 transition-colors duration-300 hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            className="hidden border border-gold px-6 py-2.5 font-montserrat text-xs uppercase tracking-widest text-gold transition-all duration-500 hover:bg-gold hover:text-black md:inline-block"
          >
            Consultation privée
          </a>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gold/40 text-gold transition-colors hover:bg-gold/10 md:hidden"
                aria-label="Ouvrir le menu"
              >
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(100%,20rem)] border-[#D4AF37]/20 bg-[#1B2A20] pt-[calc(2rem+env(safe-area-inset-top,0px))] text-white"
            >
              <SheetHeader className="text-left">
                <SheetTitle className="font-cinzel text-gold tracking-widest">
                  Menu
                </SheetTitle>
              </SheetHeader>
              <nav className="mt-10 flex flex-col gap-6" aria-label="Navigation principale">
                {navLinks.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="font-montserrat text-sm uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-4 border border-gold py-3 text-center font-montserrat text-xs uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-black"
                >
                  Consultation privée
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}
