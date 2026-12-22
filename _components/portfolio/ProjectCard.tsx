"use client";

import { useInView } from "react-intersection-observer";
import { ChevronLeft, ChevronRight } from "../ui/icons";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Project } from "@/types/project";
import Image from "next/image";
import { CTA } from "./CTA";
import { useProjectStore } from "@/store/useProjectStore";

export const ProjectCard = ({
  title,
  content,
  type,
  repository,
  deploy,
  techs,
  image,
  images,
  logo,
  list,
}: Project) => {
  const controls = useAnimation();
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: false,
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const openProjectModal = useProjectStore((state) => state.openProjectModal);

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    }
  }, [inView, controls]);

  useEffect(() => {
    if (!images || images.length === 0 || isHovered || !inView) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images?.length, isHovered, inView]);

  useEffect(() => {
    if (!inView) setCurrentIndex(0);
  }, [inView]);

  const nextSlide = () => {
    if (!images) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    if (!images) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const isVideo = (url: string) => url.endsWith(".mp4");

  return (
    <motion.article
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, ease: "easeOut" },
        },
      }}
      className="will-change-transform relative overflow-hidden rounded-2xl border border-white/70 bg-white p-4 shadow-[0_24px_70px_rgba(2,15,35,0.22)] md:p-6 lg:p-7"
    >
      <div className="relative z-10 flex flex-col lg:flex-row">
        {/* -------- Mobile Image/Carousel -------- */}
        <div
          className="relative block lg:hidden w-full h-[230px] cursor-pointer overflow-hidden rounded-xl bg-neutral-100 shadow-[0_16px_24px_-14px_rgba(2,15,35,0.55)]"
          onClick={() => {
            const currentImage =
              images && images.length > 0 ? images[currentIndex] : image;
            openProjectModal(
              currentImage,
              isVideo(currentImage) ? "video" : "image",
              images,
              currentIndex,
            );
          }}
        >
          {images && images.length > 0 ? (
            <AnimatePresence mode="popLayout">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 w-full h-full"
              >
                {isVideo(images[currentIndex]) ? (
                  <video
                    src={images[currentIndex]}
                    autoPlay
                    muted
                    loop
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <Image
                    src={images[currentIndex]}
                    fill
                    alt="Portada"
                    quality={100}
                    sizes="(max-width: 768px) 100vw, 500px"
                    className="object-cover"
                  />
                )}
              </motion.div>
            </AnimatePresence>
          ) : (
            <Image
              src={image}
              fill
              alt="Portada"
              quality={100}
              sizes="(max-width: 768px) 100vw, 500px"
              className="object-cover"
            />
          )}
        </div>

        <div className="pt-6 lg:order-1 lg:py-0 lg:pr-10 flex flex-col flex-3">
          <div className="flex flex-col justify-center gap-2">
            <div className="pb-4">
              <div className="flex items-center gap-2">
                {logo && (
                  <Image
                    src={logo}
                    alt="Portada"
                    width={32}
                    height={32}
                    className="size-[2rem] rounded-full"
                  />
                )}
                <h4 className="text-2xl font-bold tracking-tight text-neutral-700 md:text-[2rem]">
                  {title}
                </h4>
              </div>
              <p className="mt-2 text-[11px] uppercase tracking-wide font-bold bg-blue-50 text-blue-800 w-fit px-3 py-1 rounded-full border border-blue-100">
                {type}
              </p>
            </div>
            <p
              className="text-neutral-800 text-[.95rem] leading-relaxed "
              dangerouslySetInnerHTML={{ __html: content }}
            />

            {list && (
              <ul className="space-y-1 text-neutral-700 text-[14px]">
                {list.map((item, index) => (
                  <li key={index}>✨ {item}</li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2 mt-4">
              {techs.map((tech, index) => (
                <span
                  key={index}
                  className="select-none bg-neutral-50 text-neutral-700 text-xs px-3 py-[6px] rounded-full font-semibold flex items-center gap-2 border border-neutral-200"
                >
                  {typeof tech === "object" && tech.img && tech.img !== "" ? (
                    <>
                      <Image
                        src={tech.img}
                        alt={tech.name}
                        width={100}
                        height={100}
                        className="inline-block size-[20px] object-contain"
                      />
                      {tech.name}
                    </>
                  ) : typeof tech === "object" ? (
                    tech.name
                  ) : (
                    tech
                  )}
                </span>
              ))}
            </div>
          </div>
          {(repository || deploy) && (
            <div className="mt-auto md:mt-0 pt-5 border-neutral-200">
              <CTA repository={repository} deploy={deploy} />
            </div>
          )}
        </div>

        <div
          className="relative w-full hidden lg:order-2 lg:flex flex-col gap-3 lg:w-[48%] lg:min-w-[420px] lg:self-stretch"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {images && images.length > 0 ? (
            <div className="flex min-h-[362px] h-full flex-col gap-3">
              <div
                className="relative w-full min-h-[250px] flex-[2] rounded-xl group cursor-pointer overflow-hidden bg-neutral-100 shadow-[0_16px_24px_-14px_rgba(2,15,35,0.55)]"
                onClick={() =>
                  openProjectModal(
                    images[currentIndex],
                    isVideo(images[currentIndex]) ? "video" : "image",
                    images,
                    currentIndex,
                  )
                }
              >
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 w-full h-full"
                  >
                    {isVideo(images[currentIndex]) ? (
                      <video
                        src={images[currentIndex]}
                        autoPlay
                        muted
                        loop
                        className="object-cover w-full h-full rounded-md"
                      />
                    ) : (
                      <Image
                        src={images[currentIndex]}
                        fill
                        alt="Portada"
                        quality={100}
                        sizes="(max-width: 1200px) 50vw, 600px"
                        className="object-cover"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    prevSlide();
                  }}
                  className="absolute size-10 flex items-center justify-center left-2 top-1/2 -translate-y-1/2 bg-neutral-950/70 hover:bg-neutral-950 text-white p-2 rounded-full border-0 z-20"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    nextSlide();
                  }}
                  className="absolute size-10 flex items-center justify-center right-2 top-1/2 -translate-y-1/2 bg-neutral-950/70 hover:bg-neutral-950 text-white p-2 rounded-full border-0 z-20"
                >
                  <ChevronRight size={22} />
                </button>
              </div>
              {images.length > 1 && (
                <div
                  className={`grid min-h-[100px] flex-1 gap-3 ${
                    images.length > 2 ? "grid-cols-2" : "grid-cols-1"
                  }`}
                >
                  {[1, 2]
                    .filter((offset) => offset < images.length)
                    .map((offset) => {
                      const index = (currentIndex + offset) % images.length;
                      const preview = images[index];

                      return (
                        <button
                          key={index}
                          type="button"
                          aria-label={`Mostrar imagen ${index + 1}`}
                          onClick={() => setCurrentIndex(index)}
                          className="relative min-h-0 overflow-hidden rounded-xl border-0 bg-neutral-100 p-0 shadow-[0_12px_20px_-14px_rgba(2,15,35,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                        >
                          {isVideo(preview) ? (
                            <video
                              src={preview}
                              autoPlay
                              muted
                              loop
                              playsInline
                              className="absolute inset-0 size-full object-cover"
                            />
                          ) : (
                            <Image
                              src={preview}
                              fill
                              alt={`Vista previa ${index + 1}`}
                              quality={90}
                              sizes="(max-width: 1200px) 25vw, 300px"
                              className="object-cover"
                            />
                          )}
                        </button>
                      );
                    })}
                </div>
              )}
            </div>
          ) : (
            <div
              className="relative w-full h-[300px] rounded-xl cursor-pointer overflow-hidden bg-neutral-100 shadow-[0_16px_24px_-14px_rgba(2,15,35,0.55)]"
              onClick={() => openProjectModal(image, "image")}
            >
              <Image
                src={image}
                fill
                alt="Portada"
                quality={100}
                sizes="(max-width: 1200px) 50vw, 600px"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};
