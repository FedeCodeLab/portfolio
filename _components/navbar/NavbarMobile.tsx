"use client";

import { useMenuMobileStore } from "@/store/useMenuMobileStore";
import { Menu } from "../ui/icons";
import { useEffect } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

export const NavbarMobile = () => {
  const { isOpen, toggleMenu } = useMenuMobileStore();
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const bounceY = useSpring(
    useTransform(scrollVelocity, [-1500, 0, 1500], [6, 0, -6]),
    { stiffness: 300, damping: 20 },
  );

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  return (
    <div className="fixed left-1/2 top-4 -translate-x-1/2 w-[90%] lg:hidden z-50">
      <motion.div
        style={{ y: bounceY }}
        className="bg-[#05070a]/75 w-full py-3 px-5 flex items-center justify-between rounded-full shadow-[0_12px_36px_rgba(2,15,35,0.35)] backdrop-blur-xl"
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Volver al inicio"
          className="flex size-10 cursor-pointer items-center justify-center rounded-full transition-transform duration-300 hover:scale-105"
        >
          <img src="/favicon.ico" alt="" width={36} height={36} />
        </button>

        <button
          aria-label="Toggle menu"
          onClick={toggleMenu}
          className="flex size-10 items-center justify-center rounded-full border border-[#cbdced] bg-white text-neutral-800 transition-all duration-300 hover:bg-blue-50 cursor-pointer"
        >
          <Menu size={24} />
        </button>
      </motion.div>
    </div>
  );
};
