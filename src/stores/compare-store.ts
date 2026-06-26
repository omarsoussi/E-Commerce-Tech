"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

type CompareState = {
  slugs: string[];
  toggle: (slug: string) => void;
};

export const useCompareStore = create<CompareState>()(
  persist(
    (set) => ({
      slugs: [],
      toggle: (slug) =>
        set((state) => {
          if (state.slugs.includes(slug)) {
            return { slugs: state.slugs.filter((entry) => entry !== slug) };
          }

          return { slugs: [...state.slugs, slug].slice(-4) };
        }),
    }),
    {
      name: "nexora-compare",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
