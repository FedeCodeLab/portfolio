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
          className="!rounded-full !border-neutral-950 !bg-neutral-950 !text-white hover:!border-neutral-800 hover:!bg-neutral-800 dark:!border-neutral-950 dark:!bg-neutral-950 dark:!text-white dark:hover:!border-neutral-800 dark:hover:!bg-neutral-800"
        >
          <Shortcut size={20} />
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            Visitar
          </span>
        </LinkButton>
      )}
      {repository && (
        <LinkButton href={repository} size={"small"} variant={"ghostGray"}>
          <Github size={20} />
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            Repositorio
          </span>
        </LinkButton>
      )}
    </div>
  );
};
