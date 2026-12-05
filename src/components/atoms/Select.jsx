import { useId } from 'react';

/** SelectDropdown (Ordenar por, ciudad, banco...). */
export default function Select({ label, options, inline, className = '', error, ...rest }) {
  const id = useId();
  return (
    <div className={`field${inline ? ' field--inline' : ''}${error ? ' field--error' : ''} ${className}`}>
      {label && <label htmlFor={id} className="field__label">{label}</label>}
      <select id={id} className="input select" {...rest}>
        {options.map((o) => {
          const [value, text] = Array.isArray(o) ? o : [o, o];
          return <option key={value} value={value}>{text}</option>;
        })}
      </select>
      {error && <small className="field__msg">{error}</small>}
    </div>
  );
}
