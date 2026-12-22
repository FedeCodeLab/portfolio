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
          className="!rounded-full !border-blue-800 !bg-blue-800 !text-white hover:!border-blue-900 hover:!bg-blue-900 dark:!border-blue-800 dark:!bg-blue-800 dark:!text-white dark:hover:!border-blue-900 dark:hover:!bg-blue-900"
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
          className="dark:!bg-slate-700 dark:!text-white dark:hover:!bg-slate-800"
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
