"use client";

import { motion } from "framer-motion";

export default function Reservation() {
  return (
    <section id="contact" className="py-24 bg-charcoal relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        
        <motion.h3 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-gold text-sm uppercase tracking-[0.3em] mb-3"
        >
          Votre Table
        </motion.h3>
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-4xl md:text-5xl font-serif text-white mb-12"
        >
          Réserver l'Expérience
        </motion.h2>

        {/* Le Formulaire */}
        <motion.form 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-white/5 p-8 md:p-12 border border-white/10 shadow-2xl backdrop-blur-sm"
        >
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Input Nom */}
            <div className="text-left">
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Nom Complet</label>
              <input 
                type="text" 
                className="w-full bg-transparent border-b border-gray-700 py-2 text-white focus:outline-none focus:border-gold transition-colors"
                placeholder="John Doe"
              />
            </div>
            
            {/* Input Email */}
            <div className="text-left">
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email</label>
              <input 
                type="email" 
                className="w-full bg-transparent border-b border-gray-700 py-2 text-white focus:outline-none focus:border-gold transition-colors"
                placeholder="john@example.com"
              />
            </div>

            {/* Input Date */}
            <div className="text-left">
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Date</label>
              <input 
                type="date" 
                className="w-full bg-transparent border-b border-gray-700 py-2 text-white focus:outline-none focus:border-gold transition-colors [color-scheme:dark]"
              />
            </div>

            {/* Input Personnes */}
            <div className="text-left">
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Convives</label>
              <select className="w-full bg-transparent border-b border-gray-700 py-2 text-white focus:outline-none focus:border-gold transition-colors [&>option]:bg-charcoal">
                <option>2 Personnes</option>
                <option>3 Personnes</option>
                <option>4 Personnes</option>
                <option>5+ Personnes</option>
              </select>
            </div>
          </div>

          <button 
            type="button" // Type button pour ne pas recharger la page
            className="w-full md:w-auto px-12 py-4 bg-gold text-charcoal font-bold uppercase tracking-widest hover:bg-white hover:text-charcoal transition-all duration-300"
          >
            Confirmer la demande
          </button>
          
          <p className="mt-6 text-xs text-gray-500">
            * Pour les groupes de plus de 8 personnes, merci de nous contacter directement par téléphone.
          </p>
        </motion.form>

      </div>
    </section>
  );
}