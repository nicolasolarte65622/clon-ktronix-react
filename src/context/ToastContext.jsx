import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const ToastContext = createContext(null);

/** Avisos breves (SRP): solo muestra mensajes. */
export function ToastProvider({ children, duration = 2800 }) {
  const [toast, setToast] = useState(null);
  const notify = useCallback((msg) => setToast({ msg, id: Date.now() }), []);
  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), duration);
    return () => clearTimeout(t);
  }, [toast, duration]);
  return <ToastContext.Provider value={{ toast, notify }}>{children}</ToastContext.Provider>;
}

export const useToast = () => useContext(ToastContext);
