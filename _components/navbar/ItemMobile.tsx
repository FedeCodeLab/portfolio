"use client";

import { useRefsStore } from "@/store/useRefsStore";
import { useMenuMobileStore } from "@/store/useMenuMobileStore";
import { ReactNode, RefObject } from "react";

interface ItemProps {
  sectionRef: any;
  children: ReactNode;
}

export const ItemMobile = ({ sectionRef, children }: ItemProps) => {
  useRefsStore();
  const { setIsOpen } = useMenuMobileStore();

  const scrollToSection = (ref: RefObject<HTMLElement | null> | null) => {
    const element = ref?.current;
    if (element) {
      const offsetTop = element.offsetTop;
      const offset = 40;
      window.scrollTo({
        top: offsetTop - offset,
        behavior: "smooth",
      });
      setIsOpen(false);
    }
  };

  return (
    <button
      onClick={() => scrollToSection(sectionRef)}
      className="mx-4 my-1 rounded-full py-3.5 cursor-pointer font-medium text-neutral-700 transition-colors duration-300 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white"
    >
      <span className="">{children}</span>
    </button>
  );
};
