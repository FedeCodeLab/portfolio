import { create } from "zustand";

type ProjectModalState = {
  isOpen: boolean;
  mediaUrl: string | null;
  mediaType: "image" | "video" | null;
  mediaItems: string[];
  mediaIndex: number;
  openProjectModal: (
    url: string,
    type: "image" | "video",
    mediaItems?: string[],
    initialIndex?: number
  ) => void;
  navigateProjectMedia: (direction: -1 | 1) => void;
  closeProjectModal: () => void;
};

export const useProjectStore = create<ProjectModalState>((set) => ({
  isOpen: false,
  mediaUrl: null,
  mediaType: null,
  mediaItems: [],
  mediaIndex: 0,
  openProjectModal: (
    url: string,
    type: "image" | "video",
    mediaItems = [url],
    initialIndex = mediaItems.indexOf(url)
  ) => {
    const index =
      initialIndex >= 0 && initialIndex < mediaItems.length ? initialIndex : 0;
    set({
      isOpen: true,
      mediaUrl: mediaItems[index] ?? url,
      mediaType:
        mediaItems[index]?.endsWith(".mp4") ? "video" : type,
      mediaItems,
      mediaIndex: index,
    });
  },
  navigateProjectMedia: (direction) => {
    set((state) => {
      if (state.mediaItems.length < 2) return state;

      const index =
        (state.mediaIndex + direction + state.mediaItems.length) %
        state.mediaItems.length;
      const mediaUrl = state.mediaItems[index];

      return {
        mediaUrl,
        mediaIndex: index,
        mediaType: mediaUrl.endsWith(".mp4") ? "video" : "image",
      };
    });
  },
  closeProjectModal: () => {
    set({
      isOpen: false,
      mediaUrl: null,
      mediaType: null,
      mediaItems: [],
      mediaIndex: 0,
    });
  },
}));
