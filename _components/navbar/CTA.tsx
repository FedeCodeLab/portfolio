import { Download } from "../ui/icons";
import Link from "next/link";

export const CTA = () => {
  return (
    <div className="flex items-center">
      <Link
        href="/CV-Federico-Guzman-Fullstack.pdf"
        className="group font-inter flex justify-center items-center gap-2 whitespace-nowrap rounded-full cursor-pointer font-semibold px-4 py-2.5 text-[14px] border border-white/80 bg-white text-neutral-900 shadow-sm hover:-translate-y-0.5 hover:border-white hover:bg-neutral-100 transition-all duration-300"
        target="_blank"
        download={true}
      >
        <span>
          <Download size={14} />
        </span>
        <span className="transition-transform duration-300 group-hover:translate-x-1">
          Descargar CV
        </span>
      </Link>
    </div>
  );
};
