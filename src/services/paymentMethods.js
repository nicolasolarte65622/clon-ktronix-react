// Medios de pago (OCP): cada medio declara su validación y su etiqueta.
// Para agregar uno nuevo (p. ej. Nequi) se suma una entrada sin tocar PaymentPage.
const luhn = (num) => {
  const d = num.replace(/\D/g, '');
  if (d.length < 13) return false;
  let sum = 0;
  [...d].reverse().forEach((x, i) => {
    let n = Number(x);
    if (i % 2) n = n * 2 > 9 ? n * 2 - 9 : n * 2;
    sum += n;
  });
  return sum % 10 === 0;
};

export const PAYMENT_METHODS = {
  pse: {
    icon: 'card',
    title: 'PSE',
    text: 'Débito desde tu cuenta bancaria o Nequi',
    validate: () => ({}),
    label: (d) => `PSE · ${d.bank}`,
  },
  tarjeta: {
    icon: 'card',
    title: 'Tarjeta de crédito o débito',
    text: 'Visa, Mastercard · hasta 36 cuotas',
    validate: (c) => {
      const e = {};
      if (!luhn(c.number)) e.number = 'Número de tarjeta no válido (prueba 4111 1111 1111 1111)';
      if (c.name.trim().length <= 3) e.name = 'Como aparece en la tarjeta';
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(c.exp)) e.exp = 'Formato MM/AA';
      if (!/^\d{3,4}$/.test(c.cvv)) e.cvv = '3 o 4 números';
      return e;
    },
    label: (c) => `Tarjeta terminada en ${c.number.slice(-4)} · ${c.cuotas} cuota(s)`,
  },
  efectivo: {
    icon: 'tag',
    title: 'Efectivo',
    text: 'Paga en Efecty, Baloto o en tienda',
    validate: () => ({}),
    label: () => 'Efectivo · referencia de pago',
  },
};

/** Formateadores de entrada de la tarjeta. */
export const CARD_MASKS = {
  number: (v) => v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '),
  exp: (v) => v.replace(/\D/g, '').slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2'),
  cvv: (v) => v.replace(/\D/g, '').slice(0, 4),
};
