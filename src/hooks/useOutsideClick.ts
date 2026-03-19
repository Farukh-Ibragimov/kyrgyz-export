import { useEffect } from 'react';

export const useOutsideClick = (
  ref: React.RefObject<Element | null> | React.RefObject<Element | null>[],
  callback: () => void,
  ignoreSelector?: string, // 👈
) => {
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ignoreSelector && (e.target as HTMLElement).closest(ignoreSelector)) return; // 👈

      const refsArray = Array.isArray(ref) ? ref : [ref];
      const isOutside = refsArray.every((r) => !r.current || !r.current.contains(e.target as Node));
      if (isOutside) callback();
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [ref, callback, ignoreSelector]);
};
