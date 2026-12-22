import { Github, Instagram, Linkedin } from "@/_components/ui/icons";
import Link from "next/link";

export const CTA = () => {
  return (
    <div className="flex justify-center lg:justify-start gap-4">
      <Link href="https://github.com/FedeCodeLab" target="_blank">
        <div className="bg-white p-2 rounded-full border border-neutral-200 text-neutral-950 hover:-translate-y-0.5 hover:bg-neutral-100 transition-all duration-300">
          <Github size={25} />
        </div>
      </Link>

      <Link href="https://www.linkedin.com/in/federico-guzman/" target="_blank">
        <div className="bg-white p-2 rounded-full border border-neutral-200 text-neutral-950 hover:-translate-y-0.5 hover:bg-neutral-100 transition-all duration-300">
          <Linkedin size={25} color="#000000" />
        </div>
      </Link>
    </div>
  );
};
