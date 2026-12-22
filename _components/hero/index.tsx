"use client";

import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import { CTA } from "./CTA";
import Image from "next/image";
import { useEffect, useState } from "react";

const heroLogos = [
  { name: "next", src: "/logos/next.svg", alt: "Next.js" },
  { name: "botmaker", src: "/brands/botmaker.webp", alt: "Botmaker" },
  { name: "firebase", src: "/logos/firebase.svg", alt: "Firebase" },
] as const;

export const Hero = () => {
  const [currentLogo, setCurrentLogo] =
    useState<(typeof heroLogos)[number]["name"]>("next");

  useEffect(() => {
    const timer = window.setInterval(
      () =>
        setCurrentLogo((current) => {
          const currentIndex = heroLogos.findIndex(
            (logo) => logo.name === current,
          );
          return heroLogos[(currentIndex + 1) % heroLogos.length].name;
        }),
      3000,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="will-change-transform w-[90%] min-h-screen lg:max-w-[1250px] mx-auto flex items-center justify-center md:justify-start">
      <div className="w-full flex flex-col md:flex-row md:items-center md:justify-between gap-10">
        <div className="md:max-w-[600px] flex flex-col gap-6">
          <div className="flex flex-col text-center md:text-start">
            <motion.div
              className="md:min-h-[72px] font-inter font-bold text-[2.2rem] md:text-[48px]"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="text-white">Hola, soy </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-300 to-blue-400">
                Federico
              </span>
            </motion.div>

            <motion.div
              className="text-neutral-900 dark:text-white font-inter font-bold"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <TypeAnimation
                cursor={true}
                sequence={[
                  "Desarrollador Fullstack",
                  3000,
                  "",
                  "Desarrollador Frontend Ssr",
                  3000,
                  "",
                  "Botmaker",
                  3000,
                  "",
                ]}
                wrapper="h3"
                className="!text-[1.4rem] md:!text-[1.8rem] leading-[36px]"
                repeat={Infinity}
              />
            </motion.div>
          </div>

          <div className="flex flex-col gap-6">
            <motion.p
              className="text-lg text-gray-700 dark:text-slate-200 text-center md:text-start font-medium"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              Desarrollo aplicaciones web con Next.js y React, desde sitios y
              dashboards hasta integraciones y visualizaciones de datos.
              También trabajo como implementador de soluciones
              conversacionales: configuro agentes, flujos e integraciones con
              Botmaker y Voiceflow, además de incorporar herramientas de IA.
              Me enfoco en interfaces claras, escalables y listas para
              producción.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1 }}
              className="w-full md:auto"
            >
              <CTA />
            </motion.div>
          </div>
        </div>

        <motion.div
          className="relative w-[212px] h-[212px] md:w-[260px] md:h-[260px] self-center md:self-auto shrink-0"
          role="img"
          aria-label={heroLogos.find((logo) => logo.name === currentLogo)?.alt}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.6 }}
        >
          {heroLogos.map((logo) => (
            <motion.div
              key={logo.name}
              className="absolute inset-0"
              initial={{ opacity: logo.name === "next" ? 1 : 0 }}
              animate={{ opacity: currentLogo === logo.name ? 1 : 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              aria-hidden="true"
            >
              <Image
                src={logo.src}
                alt=""
                width={260}
                height={260}
                className="w-full h-full object-contain"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
