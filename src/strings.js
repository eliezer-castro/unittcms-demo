export function capitalize(str) {
  if (typeof str !== 'string') return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverseString(str) {
  if (typeof str !== 'string') throw new Error('Input must be a string');
  return str.split('').reverse().join('');
}

export function isPalindrome(str) {
  if (typeof str !== 'string') return false;
  const clean = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return clean === clean.split('').reverse().join('');
}

export function countWords(str) {
  if (typeof str !== 'string') return 0;
  return str.trim() === '' ? 0 : str.trim().split(/\s+/).length;
}

export function trimExtraSpaces(str) {
  if (typeof str !== 'string') return str;
  return str.trim().replace(/\s+/g, ' ');
}
