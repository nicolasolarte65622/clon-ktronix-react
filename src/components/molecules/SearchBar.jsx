import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Icon from '../atoms/Icon.jsx';

/** SearchBar: InputText + BtnIcon (lupa). */
export default function SearchBar({ className = '' }) {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const navigate = useNavigate();
  useEffect(() => setQ(params.get('q') ?? ''), [params]);

  const submit = (e) => {
    e.preventDefault();
    if (q.trim()) navigate(`/buscar?q=${encodeURIComponent(q.trim())}`);
  };
  return (
    <form className={`searchbar ${className}`} role="search" onSubmit={submit}>
      <input
        type="search"
        className="searchbar__input"
        placeholder="¿Qué estás buscando hoy?"
        aria-label="Buscar productos"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button type="submit" className="searchbar__btn" aria-label="Buscar">
        <Icon name="search" size={18} />
      </button>
    </form>
  );
}
