"use client";

import { useState } from "react";
import { Copy, Email, Pin } from "../ui/icons";
import { CTA } from "../ui/CTA";

export const LeftContent = () => {
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">(
    "idle",
  );
  const email = "federicoguzman.css@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <div className="w-full max-w-5xl rounded-[25px] border border-neutral-200 bg-white p-6 shadow-[0_24px_70px_rgba(2,15,35,0.22)] md:p-10">
      <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-center">
        <div className="flex flex-col items-start gap-4 text-left">
          <span className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-neutral-600">
            Abierto a nuevas oportunidades
          </span>
          <h3 className="heading-5 !font-[600] text-neutral-900">
            ¡Trabajemos juntos!
          </h3>
          <p className="max-w-[470px] font-[600] text-[15px] text-neutral-800">
            Estoy abierto a colaborar en proyectos freelance y oportunidades
            full-time. Si tenés una idea o un proyecto en mente, ¡me encantaría
            conversar!
          </p>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 focus-visible:ring-offset-2"
          >
            <Email size={18} />
            Escribime
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-4 rounded-xl border border-white/80 bg-neutral-100/60 p-5 shadow-sm backdrop-blur-md">
            <div className="rounded-lg border border-neutral-200 bg-white p-2 text-neutral-700">
              <Email size={30} />
            </div>
            <div className="min-w-0 flex-1 text-left font-[600] text-neutral-800">
              <div className="flex w-full items-center justify-between gap-2">
                <p className="text-[15px]">Email</p>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copiar correo electrónico"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-xs text-neutral-500 transition-colors hover:text-neutral-900"
                >
                  <Copy size={14} />
                  <span>{copyStatus === "copied" ? "Copiado" : "Copiar"}</span>
                </button>
              </div>
              <a
                href={`mailto:${email}`}
                className="min-w-0 break-all text-[14px] text-neutral-600"
              >
                {email}
              </a>
              {copyStatus === "error" && (
                <span role="status" className="block text-xs text-red-700">
                  No se pudo copiar el correo.
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-white/80 bg-neutral-100/60 p-5 shadow-sm backdrop-blur-md">
            <div className="rounded-lg border border-neutral-200 bg-white p-2 text-neutral-700">
              <Pin size={30} />
            </div>
            <div className="text-left font-[600] text-neutral-800">
              <p className="text-[15px]">Ubicación</p>
              <p className="text-[14px] text-neutral-600">
                La Rioja, La Rioja, Argentina
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-6 sm:flex-row">
        <p className="font-[600] text-[.9rem] text-neutral-900">
          También podés encontrarme en
        </p>
        <div className="text-neutral-800">
          <CTA />
        </div>
      </div>
    </div>
  );
};
