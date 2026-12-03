import { createContext, useContext } from 'react';

export interface GuideControl {
  activeTerm: string | null;
  openTerm: (id: string) => void;
  closeTerm: () => void;
}

export const GuideContext = createContext<GuideControl>({
  activeTerm: null,
  openTerm: () => {},
  closeTerm: () => {},
});

export function useGuide() {
  return useContext(GuideContext);
}
