"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Quote } from "lucide-react";

export default function Chef() {
  return (
    <section id="chef" className="py-24 bg-[#080808] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        
        {/* Colonne Texte */}
        <div className="order-2 md:order-1 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-gold text-sm uppercase tracking-[0.3em] mb-2">Le Créateur</h3>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">
              Adrien <span className="text-gold italic">Sauvage</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mb-8"
          >
            <Quote className="text-gold/30 mb-4 transform rotate-180" size={40} />
            <p className="text-xl text-gray-300 font-serif italic leading-relaxed pl-6 border-l-2 border-gold/30">
              "La cuisine ne consiste pas à nourrir, mais à émouvoir. Je cherche ce moment suspendu où la première bouchée fait fermer les yeux."
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-gray-400 leading-relaxed mb-8"
          >
            Formé dans les plus grandes maisons de Tokyo et de Paris, Adrien Sauvage a développé une signature unique. 
            Son approche minimaliste cache une complexité technique redoutable, où chaque ingrédient est poussé à son paroxysme.
          </motion.p>

          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.6 }}
             className="flex gap-8"
          >
             <div>
                <span className="block text-gold font-serif text-2xl">2018</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest">Révélation de l'année</span>
             </div>
             <div>
                <span className="block text-gold font-serif text-2xl">M.O.F</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest">Meilleur Ouvrier</span>
             </div>
          </motion.div>
        </div>

        {/* Colonne Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-1 md:order-2 relative h-[600px] w-full"
        >
          {/* Cadre décoratif */}
          <div className="absolute -bottom-6 -right-6 w-2/3 h-2/3 border-r border-b border-gold/20 z-0" />
          
          <div className="relative h-full w-full overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 z-10">
            <Image
              src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?q=80&w=2080&auto=format&fit=crop"
              alt="Chef Adrien Sauvage"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
}