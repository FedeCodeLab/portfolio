"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export const PageBackground = () => {
  const { scrollY } = useScroll();
  const overlayOpacity = useTransform(scrollY, [0, 800], [0, 0.28]);

  return (
    <>
      <div className="page-background fixed inset-0 -z-10 h-screen w-screen" />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[-9] bg-[#061735]"
        style={{ opacity: overlayOpacity }}
      />
    </>
  );
};
