import { useCallback, useEffect, useState } from 'react';

/**
 * Índice que avanza solo cada `interval` ms (carruseles, imágenes que rotan).
 * SRP: solo lleva la cuenta; quien lo usa decide cómo se ve.
 * `delay` retrasa el primer cambio para que varios elementos no cambien a la vez.
 */
export function useAutoRotate(length, { interval = 5000, delay = 0, paused = false } = {}) {
  const [index, setIndex] = useState(0);
  const go = useCallback((i) => setIndex(((i % length) + length) % length), [length]);

  useEffect(() => {
    if (paused || length < 2) return undefined;
    const next = () => setIndex((i) => (i + 1) % length);
    let timer;
    const start = setTimeout(() => {
      next();
      timer = setInterval(next, interval);
    }, interval + delay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [paused, length, interval, delay]);

  return [index, go];
}
