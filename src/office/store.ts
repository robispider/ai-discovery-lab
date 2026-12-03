import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface OfficeState {
  /** IDs of lessons the learner has advanced from at the last step. */
  finished: string[];
  finish: (id: string) => void;
  reset: () => void;
}

/** Progress in the office course, kept apart from the AI Lab's. */
export const useOffice = create<OfficeState>()(
  persist(
    (set) => ({
      finished: [],
      finish: (id) => set((s) => (s.finished.includes(id) ? s : { finished: [...s.finished, id] })),
      reset: () => set({ finished: [] }),
    }),
    { name: 'ai-office-course', version: 1, storage: createJSONStorage(() => localStorage) },
  ),
);
