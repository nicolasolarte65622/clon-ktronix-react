import { createContext, useContext } from 'react';
import { usePersistentState } from '../hooks/usePersistentState.js';
import { useToast } from './ToastContext.jsx';

const CompareContext = createContext(null);

/** Comparador de hasta `max` productos (RF-05). */
export function CompareProvider({ storage, max = 3, children }) {
  const [compare, setCompare] = usePersistentState(storage, 'compare', []);
  const { notify } = useToast();
  const inCompare = (id) => compare.includes(id);
  const toggleCompare = (id) => {
    if (compare.includes(id)) return setCompare((c) => c.filter((x) => x !== id));
    if (compare.length >= max) return notify(`Puedes comparar hasta ${max} productos. Quita uno para agregar otro.`);
    setCompare((c) => [...c, id]);
  };
  const clearCompare = () => setCompare([]);
  return <CompareContext.Provider value={{ compare, max, inCompare, toggleCompare, clearCompare }}>{children}</CompareContext.Provider>;
}

export const useCompare = () => useContext(CompareContext);
