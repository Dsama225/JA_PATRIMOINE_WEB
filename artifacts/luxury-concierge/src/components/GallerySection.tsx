import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";

function CompareSlider({ beforeImage, afterImage }: { beforeImage: string, afterImage: string }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', () => setIsDragging(false));
      window.addEventListener('touchmove', handleTouchMove);
      window.addEventListener('touchend', () => setIsDragging(false));
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', () => setIsDragging(false));
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', () => setIsDragging(false));
    };
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      className="relative aspect-video w-full cursor-ew-resize touch-pan-y select-none overflow-hidden border border-gold/20"
      onMouseDown={(e) => { setIsDragging(true); handleMove(e.clientX); }}
      onTouchStart={(e) => { setIsDragging(true); handleMove(e.touches[0].clientX); }}
    >
      {/* After Image (Full Background) */}
      <div className="absolute inset-0 w-full h-full">
        <img src={afterImage} alt="Après restauration" className="w-full h-full object-cover" draggable={false} />
        <div className="absolute right-2 top-2 border border-gold/30 bg-black/50 px-2 py-0.5 font-montserrat text-[10px] tracking-widest text-gold backdrop-blur galaxy:right-3 galaxy:top-3 galaxy:px-3 galaxy:py-1 galaxy:text-xs md:right-4 md:top-4">APRÈS</div>
      </div>

      {/* Before Image (Clipped) */}
      <div 
        className="absolute inset-0 w-full h-full border-r-2 border-gold"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img src={beforeImage} alt="Avant restauration" className="w-full h-full object-cover filter brightness-75 contrast-75 sepia-[.2]" draggable={false} />
        <div className="absolute left-2 top-2 border border-white/20 bg-black/50 px-2 py-0.5 font-montserrat text-[10px] tracking-widest text-white/70 backdrop-blur galaxy:left-3 galaxy:top-3 galaxy:px-3 galaxy:py-1 galaxy:text-xs md:left-4 md:top-4">AVANT</div>
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-gold cursor-ew-resize flex items-center justify-center shadow-[0_0_10px_rgba(212,175,55,0.5)]"
        style={{ left: `calc(${sliderPosition}% - 2px)` }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-gold bg-[#1B2A20] md:h-8 md:w-8">
          <div className="flex gap-1">
            <div className="w-0.5 h-3 bg-gold/50" />
            <div className="w-0.5 h-3 bg-gold/50" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GallerySection() {
  return (
    <section id="gallery" className="bg-[#F5F5F5] py-16 galaxy:py-20 md:py-28 lg:py-32">
      <div className="container mx-auto px-4 galaxy:px-5 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mb-12 flex flex-col items-center text-center md:mb-20"
        >
          <h2 className="mb-4 font-cinzel text-3xl uppercase tracking-[0.2em] text-[#1B2A20] galaxy:text-4xl iphone-max:tracking-widest md:mb-6 md:text-4xl">
            Preuve par l’image
          </h2>
          <div className="w-16 h-[1px] bg-gold" />
        </motion.div>

        <div className="mx-auto flex max-w-5xl flex-col gap-10 galaxy:gap-14 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-4"
          >
            <h3 className="px-0.5 font-cinzel text-lg text-[#1B2A20] iphone:text-xl">Restauration du marbre noble</h3>
            <CompareSlider beforeImage="/marble-before.png" afterImage="/marble-after.png" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="flex flex-col gap-4"
          >
            <h3 className="px-0.5 font-cinzel text-lg text-[#1B2A20] iphone:text-xl">Rajeunissement du chêne d’héritage</h3>
            <CompareSlider beforeImage="/wood-before.png" afterImage="/wood-after.png" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
