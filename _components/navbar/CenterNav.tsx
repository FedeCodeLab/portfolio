"use client";

import { useRefsStore } from "@/store/useRefsStore";
import { Item } from "./Item";

export const CenterNav = () => {
  const { experienceRef, portfolioRef, skillsRef, timelineRef, contactRef } =
    useRefsStore();

  return (
    <nav>
      <ul className="flex gap-2 items-center text-[14px] font-semibold">
        <Item sectionRef={skillsRef}>
          Habilidades
        </Item>
        <Item sectionRef={experienceRef}>
          Experiencia
        </Item>
        <Item sectionRef={portfolioRef}>
          Portfolio
        </Item>
        <Item sectionRef={timelineRef}>
          Certificados
        </Item>
        <Item sectionRef={contactRef}>
          Contacto
        </Item>
      </ul>
    </nav>
  );
};
