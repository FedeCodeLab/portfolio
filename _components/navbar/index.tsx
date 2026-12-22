"use client";

import { NavbarMobile } from "./NavbarMobile";
import { MenuMobile } from "./MenuMobile";
import { CenterNav } from "./CenterNav";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { LeftNav } from "./LeftNav";
import { CTA } from "./CTA";

export const Navbar = () => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const bounceY = useSpring(
    useTransform(scrollVelocity, [-1500, 0, 1500], [6, 0, -6]),
    { stiffness: 300, damping: 20 },
  );

  return (
    <div className="select-none">
      <NavbarMobile />
      <MenuMobile />
      <motion.div
        style={{ y: bounceY }}
        className="hidden fixed z-30 top-4 left-1/2 h-[70px] -translate-x-1/2 lg:flex rounded-full bg-[#05070a]/60 shadow-[0_12px_36px_rgba(2,15,35,0.35)] backdrop-blur-xl"
      >
        <motion.header
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0 }}
          className="will-change-transform mx-auto w-full px-6 flex gap-[40px] justify-between items-center"
        >
          <LeftNav />
          <CenterNav />
          <CTA />
        </motion.header>
      </motion.div>
    </div>
  );
};
