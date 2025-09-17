import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const y = prefersReducedMotion ? undefined : useTransform(scrollY, [0, 300], [0, 60]);

  return (
    <section className="relative min-h-screen flex items-start md:items-center pt-32 md:pt-24">
      <div className="hero-video" aria-hidden>
        <video
          id="hero-video"
          src="/hero.mp4"
          poster="/logo_full.png"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="hero-overlay opacity-80" />
      </div>

      <div className="container-max relative text-white">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
          style={{ y }}
        >
          <img src="/logo_standalone.png" alt="Família Cata-vento" className="h-14 drop-shadow mb-6 spin-smooth" />
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">Acolhimento, segurança e brincadeiras que educam</h1>
          <p className="mt-4 text-lg text-white/90">Berçário e Educação Infantil em Campinas com proposta pedagógica atual e muito afeto.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://wa.me/5519983290921" target="_blank" rel="noreferrer" className="btn btn-cta">Falar no WhatsApp</a>
            <a href="#sobre" className="btn btn-primary">Conheça nossa proposta</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
