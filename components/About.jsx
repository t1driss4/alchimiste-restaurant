"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-32 bg-charcoal relative overflow-hidden">
      
      {/* Élément décoratif d'arrière-plan (Cercle flou) */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Colonne Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative h-[500px] w-full"
        >
          {/* Cadre doré décoratif */}
          <div className="absolute top-4 left-4 w-full h-full border border-gold/30 z-0" />
          
          {/* Image du plat/chef */}
          <div className="relative w-full h-full overflow-hidden z-10">
             <Image
              src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=2070&auto=format&fit=crop" 
              alt="Plat signature artistique"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700 ease-out"
            />
          </div>
        </motion.div>

        {/* Colonne Texte */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-gold text-sm uppercase tracking-[0.3em] mb-2">Notre Philosophie</h3>
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
              L'art de sublimer <br /> <span className="text-gray-500 italic">l'inattendu.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 leading-relaxed text-lg"
          >
            L'Alchimiste n'est pas seulement un restaurant, c'est un laboratoire de saveurs. 
            Nous déconstruisons les classiques pour les réinventer avec des textures audacieuses 
            et des techniques moléculaires. Chaque assiette raconte une histoire, chaque bouchée est une découverte.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-center gap-12 pt-4">
              <div>
                <span className="block text-3xl font-serif text-gold">3</span>
                <span className="text-xs uppercase tracking-wider text-gray-500">Étoiles Michelin</span>
              </div>
              <div>
                <span className="block text-3xl font-serif text-gold">150+</span>
                <span className="text-xs uppercase tracking-wider text-gray-500">Vins Rares</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}