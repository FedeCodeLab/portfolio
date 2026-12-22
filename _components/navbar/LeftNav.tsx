export const LeftNav = () => {
  return (
    <div className="size-10 shrink-0">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Volver al inicio"
        className="flex size-10 cursor-pointer items-center justify-center rounded-full transition-transform duration-300 hover:scale-105"
      >
        <img src="/favicon.ico" alt="" width={36} height={36} />
      </button>
    </div>
  );
};
