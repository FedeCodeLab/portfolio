import { Description } from "./Description";
import { Bottom } from "./Bottom";
import { Links } from "./Links";
import { Nav } from "./Nav";
import { Contact } from "./Contact";

export const Footer = () => {
  return (
    <footer className="relative flex flex-col border-t border-white/10 py-12">
      <div className="w-[90%] max-w-[1250px] mx-auto flex flex-col lg:flex-col justify-center lg:justify-start items-center lg:items-start gap-[40px] text-neutral-100">
        <div className="flex flex-col lg:flex-row justify-center items-center lg:items-start lg:justify-between gap-[40px] w-full">
          <Description />
          <Nav />
          <Links />
          <Contact />
        </div>

        <Bottom />
      </div>
    </footer>
  );
};
