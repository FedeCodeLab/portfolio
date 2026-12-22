"use client";

import { useFilterStore } from "@/store/filterStore";
import { useRefsStore } from "@/store/useRefsStore";
import { useRef, useEffect } from "react";
import { Button } from "../ui/Button";

export const Filters = () => {
  const portfolioRef = useRef<HTMLDivElement>(null);
  const setRefs = useRefsStore((state) => state.setRefs);

  const filterType = useFilterStore((state) => state.filterType);
  const setFilterTypeCore = useFilterStore((state) => state.setFilterType);

  const handleSetFilterType = (type: string) => {
    setFilterTypeCore(type);
  };

  useEffect(() => {
    setRefs({ portfolioRef });
  }, [setRefs]);

  return (
    <div className="flex flex-col gap-2 w-full">
      <p className="font-[600] text-[14px]">Filtros:</p>
      <div className="flex flex-wrap gap-2 w-full justify-start">
        <Button
          size={"small"}
          className={`${
            filterType === "Todos"
              ? "text-white bg-neutral-900 border-neutral-900 dark:text-neutral-950 dark:bg-white dark:border-white"
              : "!bg-white border-neutral-300 text-neutral-700 hover:!bg-neutral-100 hover:border-neutral-400 dark:!bg-neutral-900/70 dark:border-neutral-700 dark:text-neutral-200 dark:hover:!bg-neutral-800 dark:hover:border-neutral-600"
          }`}
          onClick={() => handleSetFilterType("Todos")}
        >
          Todos
        </Button>

        <Button
          size={"small"}
          className={`${
            filterType === "Experiencia laboral"
              ? "text-white bg-neutral-900 border-neutral-900 dark:text-neutral-950 dark:bg-white dark:border-white"
              : "!bg-white border-neutral-300 text-neutral-700 hover:!bg-neutral-100 hover:border-neutral-400 dark:!bg-neutral-900/70 dark:border-neutral-700 dark:text-neutral-200 dark:hover:!bg-neutral-800 dark:hover:border-neutral-600"
          }`}
          onClick={() => handleSetFilterType("Experiencia laboral")}
        >
          Experiencia laboral
        </Button>

        <Button
          size={"small"}
          className={`${
            filterType === "Proyecto"
              ? "text-white bg-neutral-900 border-neutral-900 dark:text-neutral-950 dark:bg-white dark:border-white"
              : "!bg-white border-neutral-300 text-neutral-700 hover:!bg-neutral-100 hover:border-neutral-400 dark:!bg-neutral-900/70 dark:border-neutral-700 dark:text-neutral-200 dark:hover:!bg-neutral-800 dark:hover:border-neutral-600"
          }`}
          onClick={() => handleSetFilterType("Proyecto")}
        >
          Proyecto
        </Button>
      </div>
    </div>
  );
};
