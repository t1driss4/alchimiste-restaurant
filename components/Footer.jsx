"use client";

import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] text-white pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      
      {/* Cercle décoratif en fond */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Partie Haute : Newsletter & CTA */}
        <div className="grid md:grid-cols-2 gap-16 mb-20 items-end">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif mb-6">Restez informé</h2>
            <p className="text-gray-400 mb-8 max-w-md">
              Inscrivez-vous pour recevoir nos menus de saison et nos invitations aux soirées dégustation exclusives.
            </p>
            
            {/* Formulaire stylisé */}
            <div className="relative max-w-md">
              <input 
                type="email" 
                placeholder="Votre adresse email" 
                className="w-full bg-transparent border-b border-white/20 py-4 text-white placeholder-gray-600 focus:outline-none focus:border-gold transition-colors duration-300"
              />
              <button className="absolute right-0 top-1/2 -translate-y-1/2 text-gold hover:text-white transition-colors">
                <ArrowRight />
              </button>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end">
            <h3 className="text-gold text-sm uppercase tracking-[0.3em] mb-4">Réservation</h3>
            <p className="text-3xl font-serif mb-4">+33 1 42 68 90 12</p>
            <button className="px-8 py-3 bg-white text-charcoal font-bold uppercase tracking-widest hover:bg-gold transition-colors duration-300">
              Réserver une table
            </button>
          </div>
        </div>

        {/* Séparateur */}
        <div className="h-px w-full bg-white/10 mb-16" />

        {/* Partie Basse : Infos Colonnes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1: Brand */}
          <div className="space-y-6">
            <h4 className="text-2xl font-serif font-bold">L'Alchimiste<span className="text-gold">.</span></h4>
            <p className="text-gray-500 text-sm leading-relaxed">
              Une expérience gastronomique où la science rencontre l'art culinaire.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-gold hover:text-gold transition-all duration-300">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Adresse */}
          <div>
            <h4 className="text-lg font-serif mb-6">Nous trouver</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex gap-3 items-start">
                <MapPin className="text-gold shrink-0" size={18} />
                <span>12 Rue de la Transformation,<br />75003 Paris, France</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="text-gold shrink-0" size={18} />
                <span>contact@alchimiste-paris.com</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Horaires */}
          <div>
            <h4 className="text-lg font-serif mb-6">Horaires</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="flex justify-between">
                <span>Lundi - Mardi</span>
                <span className="text-gray-600">Fermé</span>
              </li>
              <li className="flex justify-between">
                <span>Mercredi - Jeudi</span>
                <span>19:00 - 22:30</span>
              </li>
              <li className="flex justify-between">
                <span>Vendredi - Samedi</span>
                <span>19:00 - 23:00</span>
              </li>
              <li className="flex justify-between">
                <span>Dimanche</span>
                <span>12:00 - 14:30</span>
              </li>
            </ul>
          </div>

           {/* Col 4: Liens */}
           <div>
            <h4 className="text-lg font-serif mb-6">Liens Rapides</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-gold transition-colors">Mentions Légales</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Politique de confidentialité</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Carrières</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Presse</a></li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-white/5 text-gray-600 text-xs uppercase tracking-widest">
          &copy; {new Date().getFullYear()} L'Alchimiste Restaurant. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}