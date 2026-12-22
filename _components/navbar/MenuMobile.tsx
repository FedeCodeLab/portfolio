import { useMenuMobileStore } from "@/store/useMenuMobileStore";
import { Close, Download, Email } from "../ui/icons";
import { useRefsStore } from "@/store/useRefsStore";
import { ItemMobile } from "./ItemMobile";
import { CTA } from "../ui/CTA";
import Link from "next/link";

export const MenuMobile = () => {
  const { experienceRef, portfolioRef, skillsRef, timelineRef, contactRef } =
    useRefsStore();
  const { isOpen, setIsOpen } = useMenuMobileStore();
  return (
    <div
      className={`fixed lg:hidden top-0 right-0 h-dvh w-full bg-white dark:bg-[#0b0d18] transform transition-transform duration-300 ease-in-out flex flex-col justify-between ${
        isOpen ? "translate-x-0" : "translate-x-full"
      } z-50`}
    >
      <div className="flex flex-col w-full">
        <div className="w-[90%] mx-auto py-6 flex justify-end items-center">
          <button
            onClick={() => setIsOpen(false)}
            className="flex size-10 items-center justify-center rounded-full border border-neutral-300 bg-white text-neutral-800 transition-all duration-300 hover:bg-neutral-100 cursor-pointer dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:bg-neutral-800"
          >
            <Close size={24} />
          </button>
        </div>
        <div className="flex flex-col divide-y divide-gray-300 text-center dark:divide-gray-700  border-gray-300 dark:border-gray-700">
          <button
            onClick={() => {
              window.scrollTo({ top: 0, behavior: "smooth" });
              setIsOpen(false);
            }}
            className="mx-4 my-1 rounded-full py-3.5 font-medium group cursor-pointer text-neutral-700 transition-colors duration-300 hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white"
          >
            <span className="dark:hover:text-white">Inicio</span>
          </button>
          <ItemMobile sectionRef={skillsRef}>Habilidades</ItemMobile>
          <ItemMobile sectionRef={experienceRef}>Experiencia</ItemMobile>
          <ItemMobile sectionRef={portfolioRef}>Portfolio</ItemMobile>
          <ItemMobile sectionRef={timelineRef}>Certificados</ItemMobile>
          <ItemMobile sectionRef={contactRef}>Contacto</ItemMobile>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="flex justify-between gap-3 p-6">
          <div className="flex flex-col justify-start items-start gap-3">
            <p className="font-[600] text-[14px] text-neutral-600 dark:text-neutral-400">
              Conecta conmigo
            </p>
            <CTA />
          </div>

          <div className="flex justify-end items-end">
            <Link
              href="/CV-Federico-Guzman-Frontend.pdf"
              className="group font-inter flex justify-center items-center gap-2 whitespace-nowrap rounded-full cursor-pointer font-semibold px-4 py-2.5 text-[14px] border border-neutral-200 bg-white shadow-sm hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-200 text-neutral-800 transition-all duration-300"
              target="_blank"
              download
            >
              <Download size={14} />
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                Descargar CV
              </span>
            </Link>
          </div>
        </div>

        <div className="border-t dark:border-gray-700  border-gray-300 text-center">
          <div className="flex flex-col gap-3 p-6 text-[14px] text-neutral-700 dark:text-neutral-300">
            <Link
              href="mailto:federicoguzman.css@gmail.com"
              className="flex gap-2 items-center justify-center underline"
            >
              <Email size={18} />
              <p className="text-center font-semibold">
                federicoguzman.css@gmail.com
              </p>
            </Link>
            <p className="text-[14px] text-center font-semibold text-neutral-600 dark:text-neutral-400">
              ✨ 2025 · Federico Pablo Guzmán · Hecho con Next.js
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
