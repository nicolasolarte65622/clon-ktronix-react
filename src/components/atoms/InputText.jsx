import { useId } from 'react';

/** InputText con etiqueta, ayuda y error en línea (validación campo por campo). */
export default function InputText({ label, error, hint, className = '', id, ...rest }) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={`field${error ? ' field--error' : ''} ${className}`}>
      {label && <label htmlFor={inputId} className="field__label">{label}</label>}
      <input id={inputId} className="input" aria-invalid={!!error} aria-describedby={error || hint ? `${inputId}-msg` : undefined} {...rest} />
      {(error || hint) && <small id={`${inputId}-msg`} className="field__msg">{error || hint}</small>}
    </div>
  );
}
