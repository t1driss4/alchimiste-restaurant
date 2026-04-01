"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const milestones = [
  {
    year: "2008",
    title: "La Genèse",
    description:
      "Gabriel Moreau, jeune chef prodige formé entre les cuisines de Joël Robuchon et le laboratoire d'Adrià à El Bulli, revient à Paris avec une vision : fusionner la chimie et la gastronomie. Il ouvre un premier atelier confidentiel de 12 couverts au cœur du Marais.",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop",
    align: "left",
  },
  {
    year: "2011",
    title: "La Première Étoile",
    description:
      "Le Guide Michelin récompense L'Alchimiste d'une première étoile. La presse gastronomique parle d'une cuisine « hallucinatoire » où les sphérifications explosent en bouche et les émulsions défient la gravité. Les réservations s'envolent pour les six mois suivants.",
    image:
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2070&auto=format&fit=crop",
    align: "right",
  },
  {
    year: "2015",
    title: "Le Grand Voyage",
    description:
      "Gabriel ferme le restaurant six mois pour parcourir le Japon, le Pérou et la Géorgie. Il revient avec de nouvelles obsessions : le koji, la fermentation ancestrale, les épices oubliées. La carte est entièrement repensée autour de la notion de transmutation.",
    image:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=2070&auto=format&fit=crop",
    align: "left",
  },
  {
    year: "2018",
    title: "Les Trois Étoiles",
    description:
      "Consécration absolue : L'Alchimiste rejoint le cercle rarissime des tables trois étoiles. Le menu dégustation « Opus Magnum » — 17 actes, 4 heures — est salué comme « l'une des expériences culinaires les plus mémorables de la décennie » par le New York Times.",
    image:
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070&auto=format&fit=crop",
    align: "right",
  },
  {
    year: "Aujourd'hui",
    title: "L'Athanor",
    description:
      "Renommé en hommage au fourneau des alchimistes médiévaux, L'Alchimiste continue de transmuter le banal en sublime. Chaque saison, une nouvelle « Grande Œuvre » réinvente les codes. Le secret demeure le même : curiosité infinie, exigence absolue, et la conviction que chaque repas peut changer une vie.",
    image:
      "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?q=80&w=2070&auto=format&fit=crop",
    align: "left",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

function MilestoneCard({ item, index }) {
  const isRight = item.align === "right";

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center mb-28 md:mb-36 ${
        isRight ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Image */}
      <div className="relative h-72 md:h-96 overflow-hidden group">
        <div
          className={`absolute ${
            isRight ? "top-4 right-4" : "top-4 left-4"
          } w-full h-full border border-gold/25 z-0 pointer-events-none`}
        />
        <div className="relative w-full h-full overflow-hidden z-10">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
        </div>
      </div>

      {/* Texte */}
      <div className="space-y-5">
        <span className="block text-gold/60 text-xs uppercase tracking-[0.4em]">
          {item.year}
        </span>
        <h3 className="text-3xl md:text-4xl font-serif text-white leading-tight">
          {item.title}
        </h3>
        <div className="w-12 h-px bg-gold/40" />
        <p className="text-gray-400 leading-relaxed text-base md:text-lg">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function HistoirePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  return (
    <main className="bg-charcoal min-h-screen text-white overflow-x-hidden selection:bg-gold selection:text-black">
      <Navbar />

      {/* ─── HERO ─── */}
      <section
        ref={heroRef}
        className="relative h-[70vh] md:h-screen flex items-center justify-center overflow-hidden"
      >
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=2074&auto=format&fit=crop"
            alt="L'Alchimiste — Histoire"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/40 to-charcoal" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-gold text-xs uppercase tracking-[0.5em] mb-5"
          >
            Depuis 2008
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-none mb-8"
          >
            Notre{" "}
            <span className="italic text-gray-400">Histoire</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto"
          >
            De l'atelier clandestin du Marais aux trois étoiles Michelin,
            le récit d'une quête sans fin : transformer la matière en magie.
          </motion.p>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gray-500">Parcourir</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-px h-10 bg-gold/40"
          />
        </motion.div>
      </section>

      {/* ─── INTRO NARRATIVE ─── */}
      <section className="max-w-3xl mx-auto px-6 py-20 md:py-32 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-3xl md:text-4xl font-serif text-white mb-8 leading-snug">
            &ldquo;Toute grande cuisine est une forme{" "}
            <span className="italic text-gold">d'alchimie</span>.&rdquo;
          </h2>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            L'Alchimiste est né d'une conviction : la gastronomie n'est pas un simple
            artisanat — c'est une science du vivant, une transformation intime entre
            la matière brute et l'émotion pure. Chaque plat est une formule, chaque
            service un rituel, chaque convive un complice de l'expérience.
          </p>
        </motion.div>
      </section>

      {/* ─── LIGNE DÉCORATIVE ─── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex items-center gap-6">
          <div className="flex-1 h-px bg-white/5" />
          <span className="text-gold/40 text-xs uppercase tracking-[0.4em]">Chronologie</span>
          <div className="flex-1 h-px bg-white/5" />
        </div>
      </div>

      {/* ─── MILESTONES ─── */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-10">
        {milestones.map((item, index) => (
          <MilestoneCard key={item.year} item={item} index={index} />
        ))}
      </section>

      {/* ─── CHIFFRES CLÉS ─── */}
      <section className="py-20 md:py-28 border-t border-white/5 bg-[#0a0a0a]">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center"
          >
            {[
              { value: "2008", label: "Année de fondation" },
              { value: "3", label: "Étoiles Michelin" },
              { value: "17", label: "Actes — Opus Magnum" },
              { value: "150+", label: "Références de vins" },
            ].map((stat) => (
              <div key={stat.label} className="space-y-3">
                <span className="block text-4xl md:text-5xl font-serif text-gold">
                  {stat.value}
                </span>
                <span className="text-xs uppercase tracking-widest text-gray-500">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-24 md:py-36 text-center px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-2xl mx-auto space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
            Écrivez le prochain<br />
            <span className="italic text-gold">chapitre</span> avec nous.
          </h2>
          <p className="text-gray-400 text-lg">
            Réservez votre table et devenez acteur d'une soirée hors du commun.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/#reservation"
              className="px-8 py-4 bg-gold text-charcoal font-bold uppercase tracking-widest text-sm hover:bg-gold-light transition-colors duration-300"
            >
              Réserver une table
            </Link>
            <Link
              href="/"
              className="px-8 py-4 border border-white/20 text-white uppercase tracking-widest text-sm hover:border-gold hover:text-gold transition-colors duration-300"
            >
              Retour à l'accueil
            </Link>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
