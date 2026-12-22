"use client";

import { useRefsStore } from "@/store/useRefsStore";
import { Button } from "../ui/Button";
import { RefObject } from "react";

export const Contact = () => {
  const { contactRef } = useRefsStore();

  const scrollToSection = (ref: RefObject<HTMLElement | null> | null) => {
    const element = ref?.current;
    if (element) {
      const offsetTop = element.offsetTop;
      const offset = 10;
      window.scrollTo({
        top: offsetTop - offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center lg:justify-start text-center lg:text-start gap-6 flex-1 max-w-[400px]">
      <div className="flex flex-col">
        <div className="h-[40px]">
          <h4 className="text-[1.1rem] font-[600] dark:text-neutral-100">
            ¿Tienes un proyecto?
          </h4>
        </div>

        <div className="flex flex-col gap-3">
          <p>¡Hablemos y hagámoslo realidad!</p>
          <Button
            onClick={() => scrollToSection(contactRef)}
            className="border border-neutral-200 bg-white text-neutral-950 shadow-sm hover:border-neutral-300 hover:bg-neutral-100 dark:border-white dark:bg-white dark:text-neutral-950 dark:hover:border-neutral-200 dark:hover:bg-neutral-200"
          >
            Comenzar proyecto
          </Button>
        </div>
      </div>
    </div>
  );
};
