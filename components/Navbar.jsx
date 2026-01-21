"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react"; // Icônes
import Link from "next/link";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Le Concept", href: "#about" },
  { name: "La Carte", href: "#menu" },
  { name: "Le Chef", href: "#chef" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Détection du scroll pour changer le style de la navbar
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 md:px-12",
          isScrolled 
            ? "bg-charcoal/80 backdrop-blur-md border-b border-white/5 py-3" 
            : "bg-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="text-2xl font-serif font-bold text-white tracking-wider">
            L'Alchimiste<span className="text-gold">.</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href}
                className="text-sm uppercase tracking-widest text-gray-300 hover:text-gold transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
            
            <button className="px-5 py-2 border border-gold/50 text-gold text-xs uppercase tracking-widest hover:bg-gold hover:text-charcoal transition-all duration-300">
              Réserver
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-40 bg-charcoal flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-serif text-white hover:text-gold transition-colors"
              >
                {link.name}
              </Link>
            ))}
             <button className="mt-4 px-8 py-3 bg-gold text-charcoal font-bold uppercase tracking-widest">
              Réserver
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}