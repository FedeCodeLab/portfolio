import { Shortcut, Github } from "@/_components/ui/icons";
import { LinkButton } from "@/_components/ui/LinkButton";
import { ProjectLinks } from "@/types/project";

export const CTA = ({ repository, deploy }: ProjectLinks) => {
  return (
    <div className="flex gap-3 text-white">
      {deploy && (
        <LinkButton
          href={deploy}
          size={"small"}
          className="!rounded-full !border-[#0060bb] !bg-[#0060bb] !text-white hover:!border-[#004f9a] hover:!bg-[#004f9a] dark:!border-[#0060bb] dark:!bg-[#0060bb] dark:!text-white dark:hover:!border-[#004f9a] dark:hover:!bg-[#004f9a]"
        >
          <Shortcut size={20} />
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            Visitar sitio
          </span>
        </LinkButton>
      )}
      {repository && (
        <LinkButton
          href={repository}
          size={"small"}
          variant={"ghostGray"}
          className="!border-[#0060bb] !bg-[#0060bb] !text-white hover:!border-[#004f9a] hover:!bg-[#004f9a] dark:!border-[#0060bb] dark:!bg-[#0060bb] dark:!text-white dark:hover:!border-[#004f9a] dark:hover:!bg-[#004f9a]"
        >
          <Github size={20} />
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            Ir al repositorio
          </span>
        </LinkButton>
      )}
    </div>
  );
};
