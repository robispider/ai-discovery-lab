import { useEffect, useRef } from 'react';

/** Keeps the current lesson's card in view in a strip of lessons. Put the ref on the strip. */
export function useCurrentInView(current: string | number) {
  const ref = useRef<HTMLOListElement>(null);

  // Scroll only the strip sideways: scrollIntoView would also scroll the page, which on phones
  // jumps past the stage to the bottom of the lesson.
  useEffect(() => {
    const strip = ref.current;
    const card = strip?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!strip || !card) return;
    const s = strip.getBoundingClientRect();
    const c = card.getBoundingClientRect();
    if (c.left < s.left) strip.scrollLeft -= s.left - c.left + 16;
    else if (c.right > s.right) strip.scrollLeft += c.right - s.right + 16;
  }, [current]);

  return ref;
}
