// backend/src/utils/validate.js

/**
 * Valida um IMEI.
 * - Deve ser uma string de 14 a 16 dígitos.
 * - Pode aplicar o algoritmo de Luhn modificado para IMEIs.
 */
export function validateIMEI(imei) {
  if (!imei) return false;
  if (typeof imei !== 'string') imei = imei.toString();
  if (!/^\d{14,16}$/.test(imei)) return false;

  // Algoritmo Luhn simples para IMEI
  let sum = 0;
  for (let i = 0; i < imei.length; i++) {
    let n = parseInt(imei[i], 10);
    if (i % 2 === imei.length % 2) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
  }
  return sum % 10 === 0;
}