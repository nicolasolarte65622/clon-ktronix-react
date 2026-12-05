// Validación del formulario de envío como invitado (RF-02): una regla por campo.
export const SHIPPING_RULES = {
  nombre: (v) => (v.trim().split(/\s+/).length >= 2 ? '' : 'Escribe tu nombre y apellido'),
  cedula: (v) => (/^\d{6,10}$/.test(v) ? '' : 'La cédula debe tener entre 6 y 10 números, sin puntos'),
  correo: (v) => (/^\S+@\S+\.\S{2,}$/.test(v) ? '' : 'Revisa el correo, por ejemplo nombre@correo.com'),
  celular: (v) => (/^3\d{9}$/.test(v.replace(/\s/g, '')) ? '' : 'El celular debe tener 10 números y empezar por 3'),
  city: (v) => (v ? '' : 'Elige tu ciudad'),
  direccion: (v, delivery) => (delivery === 'tienda' || (/\d/.test(v) && v.trim().length >= 8) ? '' : 'Escribe la dirección completa, por ejemplo Calle 65 # 23-10'),
};

export const validateShipping = (form, delivery) =>
  Object.fromEntries(Object.entries(SHIPPING_RULES).map(([k, fn]) => [k, fn(form[k] ?? '', delivery)]));

export const hasErrors = (errors) => Object.values(errors).some(Boolean);
