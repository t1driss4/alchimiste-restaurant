"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// Données du menu enrichies avec des images
const menuData = [
  {
    category: "Entrées",
    items: [
      { 
        id: 1,
        name: "Carpaccio de Saint-Jacques", 
        desc: "Agrumes, huile de vanille, caviar citron.", 
        price: "24€",
        image: "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?q=80&w=2070&auto=format&fit=crop"
      },
      { 
        id: 2,
        name: "L'Œuf Parfait", 
        desc: "Crème de cèpes, tuile de parmesan, truffe noire.", 
        price: "22€",
        image: "https://images.unsplash.com/photo-1635439811833-777cd1135214?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      },
      { 
        id: 3,
        name: "Foie Gras Poêlé", 
        desc: "Chutney de figues, pain d'épices maison, réduction porto.", 
        price: "28€",
        image: "https://images.unsplash.com/photo-1677612184494-e1edec0d373a?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      },
    ]
  },
  {
    category: "Plats",
    items: [
      { 
        id: 4,
        name: "Filet de Bœuf Rossini", 
        desc: "Fumé au bois de hêtre, mousseline de pomme de terre.", 
        price: "45€",
        image: "https://cdn.pixabay.com/photo/2016/11/09/20/24/chicken-1812604_1280.jpg"
      },
      { 
        id: 5,
        name: "Cabillaud Skrei", 
        desc: "Cuit basse température, émulsion champagne, légumes oubliés.", 
        price: "38€",
        image: "https://images.pexels.com/photos/8601580/pexels-photo-8601580.jpeg"
      },
      { 
        id: 6,
        name: "Pigeon Royal", 
        desc: "Cuit sur coffre, jus corsé au thym, déclinaison de betteraves.", 
        price: "42€",
        image: "https://cdn.pixabay.com/photo/2020/08/15/04/22/shrimp-tempura-5489578_1280.jpg"
      },
    ]
  },
  {
    category: "Desserts",
    items: [
      { 
        id: 7,
        name: "La Sphère Chocolat", 
        desc: "Chocolat Valrhona, cœur fondant praliné, glace tonka.", 
        price: "18€",
        image: "https://images.unsplash.com/photo-1579372786545-d24232daf58c?q=80&w=2070&auto=format&fit=crop"
      },
      { 
        id: 8,
        name: "Citron Déstructuré", 
        desc: "Meringue italienne, crémeux yuzu, sablé breton.", 
        price: "16€",
        image: "https://cdn.pixabay.com/photo/2020/02/07/12/56/lemon-4827093_1280.jpg"
      },
      { 
        id: 9,
        name: "Millefeuille Vanille", 
        desc: "Vanille de Madagascar, caramel beurre salé.", 
        price: "18€",
        image: "https://cdn.pixabay.com/photo/2016/06/07/17/15/yogurt-1442034_1280.jpg"
      },
    ]
  }
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState("Plats");
  const activeItems = menuData.find(cat => cat.category === activeTab).items;

  return (
    <section id="menu" className="py-24 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* En-tête de section */}
        <div className="text-center mb-16 space-y-4">
          <motion.h3 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-gold text-sm uppercase tracking-[0.3em]"
          >
            Découverte
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-serif"
          >
            La Carte de Saison
          </motion.h2>
        </div>

        {/* Navigation des Onglets */}
        <div className="flex justify-center gap-8 mb-16 border-b border-white/10 pb-4">
          {menuData.map((tab) => (
            <button
              key={tab.category}
              onClick={() => setActiveTab(tab.category)}
              className={`relative pb-4 text-sm md:text-lg uppercase tracking-widest transition-colors duration-300 ${
                activeTab === tab.category ? "text-gold" : "text-gray-500 hover:text-white"
              }`}
            >
              {tab.category}
              {activeTab === tab.category && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gold"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Grille de Cartes (GRID) */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {activeItems.map((item) => (
              <motion.div 
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-white/5 border border-white/5 hover:border-gold/30 transition-colors duration-300 flex flex-col"
              >
                {/* Image du plat avec effet de Zoom */}
                <div className="relative h-64 w-full overflow-hidden">
                  <Image 
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                  />
                  {/* Overlay sombre pour que ça ne flash pas trop */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500" />
                </div>

                {/* Contenu Texte */}
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-xl font-serif text-white group-hover:text-gold transition-colors duration-300">
                      {item.name}
                    </h4>
                    <span className="text-gold font-bold font-sans ml-4">{item.price}</span>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                    {item.desc}
                  </p>
                  
                  {/* Petit lien décoratif en bas de carte */}
                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs uppercase tracking-widest text-gold">Commander</span>
                    <div className="h-[1px] w-8 bg-gold" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bouton global */}
        <div className="text-center mt-20">
          <button className="px-10 py-4 bg-gold text-charcoal font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300">
            Réserver votre expérience
          </button>
        </div>

      </div>
    </section>
  );
}