"use client";

import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { zodResolver } from "@hookform/resolvers/zod";
import { LeftContent } from "./LeftContent";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "El nombre es obligatorio"),
  email: z.string().email("Email inválido"),
  subject: z.string().min(2, "El asunto es obligatorio"),
  message: z.string().min(5, "El mensaje es demasiado corto"),
});

type FormData = z.infer<typeof schema>;

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { executeRecaptcha } = useGoogleReCaptcha();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    if (!executeRecaptcha) return;
    setLoading(true);

    const token = await executeRecaptcha("form_submit");

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, token }),
    });

    setLoading(false);
    if (res.ok) {
      setSent(true);
      reset();
    }
  };

  return (
    <div className="flex flex-col md:flex-row w-full rounded-[25px]  border border-[#E8E8E8] dark:border-transparent shadow-xl">
      <LeftContent />

      <div className="bg-blue-400 dark:bg-[#0f172a] px-[20px] pt-[20px] pb-20 md:p-10 flex-1">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <h3 className="heading-5 !font-[600] text-white dark:text-blue-500">
            Enviame un mensaje
          </h3>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="name"
              className="text-[.9rem] font-semibold text-white"
            >
              Nombre *
            </label>
            <input
              id="name"
              disabled
              {...register("name")}
              placeholder="Ingresa tu nombre..."
              className="p-3 rounded border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-[#090e1b] focus:ring-2 focus:ring-pink-700 focus:outline-0 focus:border-transparent"
            />
            {errors.name && (
              <div className="w-fit bg-red-200 border border-red-600 px-3 py-[2px] text-red-600  rounded-[6px]">
                <p className="text-[13px]">{errors.name.message}</p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label
              className="text-white text-[.9rem] font-semibold"
              htmlFor="subject"
            >
              Asunto *
            </label>
            <input
              id="subject"
              disabled
              {...register("subject")}
              placeholder="Ingresa tu asunto..."
              className="p-3 rounded border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-[#090e1b] focus:ring-2 focus:ring-pink-700 focus:outline-0 focus:border-transparent"
            />
            {errors.subject && (
              <div className="w-fit bg-red-200 border border-red-600 px-3 py-[2px] text-red-600  rounded-[6px]">
                <p className="text-[13px]">{errors.subject.message}</p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label
              className="text-white text-[.9rem] font-semibold"
              htmlFor="email"
            >
              Email *
            </label>
            <input
              id="email"
              disabled
              {...register("email")}
              placeholder="Ingresa tu correo..."
              className="p-3 rounded border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-[#090e1b] focus:ring-2 focus:ring-pink-700 focus:outline-0 focus:border-transparent"
            />
            {errors.email && (
              <div className="w-fit bg-red-200 border border-red-600 px-3 py-[2px] text-red-600  rounded-[6px]">
                <p className="text-[13px]">{errors.email.message}</p>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label
              className="text-white text-[.9rem] font-semibold"
              htmlFor="message"
            >
              Mensaje *
            </label>
            <textarea
              id="message"
              disabled
              {...register("message")}
              placeholder="Contame qué tenés en mente…"
              className="p-3 h-32 resize-none rounded border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-[#090e1b] focus:ring-2 focus:ring-pink-700 focus:outline-0 focus:border-transparent"
            />
            {errors.message && (
              <div className="w-fit bg-red-200 border border-red-600 px-3 py-[2px] text-red-600  rounded-[6px]">
                <p className="text-[13px]">{errors.message.message}</p>
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled
            className="rounded-full bg-blue-600 dark:bg-blue-800 text-white py-3 px-4 cursor-not-allowed opacity-50"
          >
            {loading ? "Enviando..." : "Enviar mensaje"}
          </button>

          {sent && (
            <p className="text-green-600 text-center mt-2">
              ✅ ¡Mensaje enviado con éxito!
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
