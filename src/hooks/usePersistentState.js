import { useEffect, useState } from 'react';

/** Estado de React que se guarda en el almacenamiento inyectado. */
export function usePersistentState(storage, key, initial) {
  const [value, setValue] = useState(() => storage.get(key, initial));
  useEffect(() => storage.set(key, value), [storage, key, value]);
  return [value, setValue];
}
