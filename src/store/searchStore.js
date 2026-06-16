import { create } from "zustand";
import { persist } from "zustand/middleware";

const useSearchStore = create(
  persist(
    (set) => ({
      searches: [],

      addSearch: (username) =>
        set((state) => {
          const trimmed =
            username.trim();

          if (!trimmed)
            return state;

          return {
            searches: [
              trimmed,
              ...state.searches.filter(
                (item) =>
                  item !== trimmed
              ),
            ].slice(0, 5),
          };
        }),

      clearHistory: () =>
        set({
          searches: [],
        }),
    }),
    {
      name: "github-search-history",
    }
  )
);

export default useSearchStore;