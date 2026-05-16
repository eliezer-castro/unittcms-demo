export function multiply(a, b) {
  return a * b;
}

export function power(base, exp) {
  return Math.pow(base, exp);
}

export function isEven(n) {
  return n % 2 === 0;
}

export function factorial(n) {
  if (n < 0) throw new Error('Fatorial não definido para números negativos');
  if (n === 0 || n === 1) return 1;
  return n * factorial(n - 1);
}

export function findMax(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error('Array deve conter pelo menos um número');
  }
  return Math.max(...arr);
}
