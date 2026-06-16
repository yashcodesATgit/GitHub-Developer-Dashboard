import { create } from "zustand";
import { persist } from "zustand/middleware";

const useSearchStore = create(
  persist(
    (set) => ({
      history: [],

      addSearch: (username) =>
        set((state) => ({
          history: [
            username,
            ...state.history.filter(
              (item) => item !== username
            ),
          ].slice(0, 5),
        })),
    }),
    {
      name: "search-history",
    }
  )
);

export default useSearchStore;