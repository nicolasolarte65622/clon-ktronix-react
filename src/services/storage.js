// Abstracción de almacenamiento (DIP): los contextos dependen de esta interfaz {get, set},
// no de localStorage. En pruebas se puede inyectar createMemoryStorage().

export function createLocalStorage(prefix = 'kx-') {
  return {
    get(key, fallback) {
      try {
        const raw = window.localStorage.getItem(prefix + key);
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(prefix + key, JSON.stringify(value));
      } catch {
        /* almacenamiento lleno o bloqueado: se ignora */
      }
    },
  };
}

export function createMemoryStorage(initial = {}) {
  const data = { ...initial };
  return {
    get: (key, fallback) => (key in data ? data[key] : fallback),
    set: (key, value) => {
      data[key] = value;
    },
  };
}
