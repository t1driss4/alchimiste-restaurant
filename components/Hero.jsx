"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* 1. Background Image avec Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop"
          alt="Ambiance restaurant sombre"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
      </div>

      {/* 2. Contenu Texte Animé */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        
        {/* Slogan */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="block text-gold font-sans tracking-[0.2em] text-sm md:text-base uppercase mb-4"
        >
          Bistronomie Fusion
        </motion.span>

        {/* Titre Principal */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-9xl font-serif text-white mb-6"
        >
          L'Alchimiste
        </motion.h1>

        {/* Sous-titre */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-gray-300 font-sans text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Là où la science culinaire rencontre l'art. Une expérience sensorielle inoubliable au cœur de la ville.
        </motion.p>

        {/* Bouton CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        >
          <button className="group relative px-8 py-4 bg-transparent border border-gold text-gold font-sans uppercase tracking-widest text-sm hover:bg-gold hover:text-charcoal transition-all duration-300 ease-in-out">
            Réserver une table
            <div className="absolute inset-0 bg-gold/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </motion.div>
      </div>
      
      {/* Indicateur de Scroll */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-gray-500">Explorer</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent opacity-50" />
      </motion.div>
    </section>
  );
}