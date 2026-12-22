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
        className="cursor-pointer rounded-full py-1.5 hover:text-neutral-200"
      >
        {children}
      </button>
    </li>
  );
};
