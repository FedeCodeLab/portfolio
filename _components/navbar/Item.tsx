"use client";

import { useRefsStore } from "@/store/useRefsStore";
import { ReactNode, RefObject } from "react";

interface ItemProps {
  sectionRef: any;
  children: ReactNode;
}

export const Item = ({ sectionRef, children }: ItemProps) => {
  useRefsStore();

  const scrollToSection = (ref: RefObject<HTMLElement | null> | null) => {
    const element = ref?.current;
    if (element) {
      const offsetTop = element.offsetTop;
      const offset = 40;
      window.scrollTo({
        top: offsetTop - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <li>
      <button
        onClick={() => scrollToSection(sectionRef)}
        className="group cursor-pointer rounded-full px-3 py-2 font-semibold text-slate-100 transition-colors hover:bg-white/10 hover:text-white"
      >
        <span className="text-[.9rem]">{children}</span>
      </button>
    </li>
  );
};
