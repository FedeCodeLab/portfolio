"use client";

import { useProjectStore } from "@/store/useProjectStore";
import { ChevronLeft, ChevronRight, Close } from "../ui/icons";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export const ProjectModal = () => {
  const {
    isOpen,
    mediaUrl,
    mediaType,
    mediaItems,
    mediaIndex,
    closeProjectModal,
    navigateProjectMedia,
  } = useProjectStore();
  const [direction, setDirection] = useState<-1 | 1>(1);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeProjectModal();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
      return () => {
        document.removeEventListener("keydown", handleEscape);
        document.body.style.overflow = "unset";
      };
    }
  }, [isOpen, closeProjectModal]);

  if (!isOpen || !mediaUrl) return null;

  const previousIndex =
    (mediaIndex - 1 + mediaItems.length) % mediaItems.length;
  const nextIndex = (mediaIndex + 1) % mediaItems.length;
  const previousMedia =
    mediaItems[previousIndex] ?? mediaUrl;
  const nextMedia = mediaItems[nextIndex] ?? mediaUrl;
  const changeMedia = (nextDirection: -1 | 1) => {
    setDirection(nextDirection);
    navigateProjectMedia(nextDirection);
  };
  const renderPreview = (url: string, label: string, index: number) => (
    <div
      key={label}
      className="relative flex h-full items-center justify-center"
    >
      <motion.div
        key={index}
        initial={false}
        animate={{ opacity: 0.75, scale: 1 }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="relative h-full w-full"
      >
        {url.endsWith(".mp4") ? (
          <video
            src={url}
            muted
            autoPlay
            loop
            playsInline
            className="h-full w-full object-contain"
            aria-label={label}
          />
        ) : (
          <Image
            src={url}
            alt={label}
            fill
            sizes="(max-width: 768px) 30vw, 400px"
            className="object-contain"
          />
        )}
      </motion.div>
    </div>
  );
  const currentMediaView = (
    <AnimatePresence initial={false}>
      <motion.div
        key={mediaIndex}
        initial={{
          opacity: 0,
          x: direction === 1 ? "30%" : "-30%",
          scale: 0.8,
        }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {mediaType === "video" ? (
          <video
            src={mediaUrl}
            controls
            autoPlay
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
          />
        ) : (
          <div className="relative w-full h-full">
            <Image
              src={mediaUrl}
              alt="Project Media"
              fill
              className="object-contain"
              quality={100}
            />
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );

  return (
    <div
      className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[9999] flex items-center justify-center p-4"
      onClick={closeProjectModal}
    >
      <button
        type="button"
        onClick={closeProjectModal}
        className="absolute top-4 right-4 p-2 text-white/70 hover:text-white bg-neutral-800/50 hover:bg-neutral-800 rounded-full transition-all cursor-pointer z-50"
        title="Cerrar"
        aria-label="Cerrar"
      >
        <Close size={22} />
      </button>
      {mediaItems.length > 1 && (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              changeMedia(-1);
            }}
            className="absolute left-4 top-1/2 z-50 -translate-y-1/2 p-2 text-white bg-neutral-800/70 hover:bg-neutral-700 rounded-full transition-colors cursor-pointer"
            aria-label="Mostrar imagen anterior"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              changeMedia(1);
            }}
            className="absolute right-4 top-1/2 z-50 -translate-y-1/2 p-2 text-white bg-neutral-800/70 hover:bg-neutral-700 rounded-full transition-colors cursor-pointer"
            aria-label="Mostrar imagen siguiente"
          >
            <ChevronRight size={24} />
          </button>
        </>
      )}
      <div
        className="relative bg-transparent max-w-6xl w-full h-[90vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-[90vh] w-full">
          {mediaItems.length > 1 && (
            <>
              <div className="absolute left-0 top-1/2 z-0 h-[85%] w-[40%] -translate-y-1/2">
                {renderPreview(previousMedia, "Imagen anterior", previousIndex)}
              </div>
              <div className="absolute right-0 top-1/2 z-0 h-[85%] w-[40%] -translate-y-1/2">
                {renderPreview(nextMedia, "Imagen siguiente", nextIndex)}
              </div>
            </>
          )}
          <div className="absolute inset-y-0 left-12 right-12 z-10">
            {currentMediaView}
          </div>
        </div>
      </div>
    </div>
  );
};
