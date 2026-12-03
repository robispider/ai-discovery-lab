import { createContext, useContext } from 'react';

export interface GuideControl {
  activeTerm: string | null;
  flowOpen: boolean;
  openTerm: (id: string) => void;
  openFlow: () => void;
  closeTerm: () => void;
}

export const GuideContext = createContext<GuideControl>({
  activeTerm: null,
  flowOpen: false,
  openTerm: () => {},
  openFlow: () => {},
  closeTerm: () => {},
});

export function useGuide() {
  return useContext(GuideContext);
}
