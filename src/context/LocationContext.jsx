import { createContext, useContext } from 'react';
import { usePersistentState } from '../hooks/usePersistentState.js';

const LocationContext = createContext(null);

/** Ciudad del usuario para estimar la entrega (SRP). */
export function LocationProvider({ storage, defaultCity = 'Manizales', children }) {
  const [city, setCity] = usePersistentState(storage, 'city', defaultCity);
  return <LocationContext.Provider value={{ city, setCity }}>{children}</LocationContext.Provider>;
}

export const useLocationCity = () => useContext(LocationContext);
