import { useEffect, useState } from 'react';

const endOfDay = () => {
  const d = new Date();
  d.setHours(23, 59, 59, 999);
  return d;
};

/** Contador "Terminan en 05 : 23 : 41" hasta la medianoche. */
export default function Countdown() {
  const [left, setLeft] = useState(() => endOfDay() - new Date());
  useEffect(() => {
    const t = setInterval(() => setLeft(endOfDay() - new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const s = Math.max(0, Math.floor(left / 1000));
  const parts = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((n) => String(n).padStart(2, '0'));
  return (
    <span className="countdown" aria-label={`Terminan en ${parts[0]} horas, ${parts[1]} minutos`}>
      <small>Terminan en</small>
      {parts.map((p, i) => (
        <span key={i} className="countdown__part">
          <b>{p}</b>
          {i < 2 && <i>:</i>}
        </span>
      ))}
    </span>
  );
}
