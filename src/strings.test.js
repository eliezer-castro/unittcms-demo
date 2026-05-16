import { describe, it, expect } from 'vitest';
import { capitalize, reverseString, isPalindrome, countWords, trimExtraSpaces } from './strings.js';

describe('Funções de Strings', () => {
  describe('capitalize', () => {
    it('deve capitalizar a primeira letra de uma string', () => {
      expect(capitalize('hello')).toBe('Hello');
      expect(capitalize('world')).toBe('World');
    });

    it('deve lidar com strings vazias', () => {
      expect(capitalize('')).toBe('');
    });

    it('deve lidar com strings de um caractere', () => {
      expect(capitalize('a')).toBe('A');
    });

    it('deve retornar entrada original para tipos não-string', () => {
      expect(capitalize(123)).toBe(123);
      expect(capitalize(null)).toBe(null);
    });
  });

  describe('reverseString', () => {
    it('deve inverter uma string corretamente', () => {
      expect(reverseString('hello')).toBe('olleh');
      expect(reverseString('abcd')).toBe('dcba');
    });

    it('deve lidar com strings vazias', () => {
      expect(reverseString('')).toBe('');
    });

    it('deve lidar com palíndromos', () => {
      expect(reverseString('racecar')).toBe('racecar');
    });

    it('deve lançar erro para tipos não-string', () => {
      expect(() => reverseString(123)).toThrow();
    });
  });

  describe('isPalindrome', () => {
    it('deve identificar palíndromos simples', () => {
      expect(isPalindrome('racecar')).toBe(true);
      expect(isPalindrome('level')).toBe(true);
    });

    it('deve identificar não-palíndromos', () => {
      expect(isPalindrome('hello')).toBe(false);
      expect(isPalindrome('world')).toBe(false);
    });

    it('deve ignorar maiúsculas e minúsculas', () => {
      expect(isPalindrome('Racecar')).toBe(true);
    });

    it('deve ignorar espaços e pontuação', () => {
      expect(isPalindrome('A man a plan a canal Panama')).toBe(true);
    });

    it('deve retornar false para tipos não-string', () => {
      expect(isPalindrome(123)).toBe(false);
    });
  });

  describe('countWords', () => {
    it('deve contar palavras corretamente', () => {
      expect(countWords('hello world')).toBe(2);
      expect(countWords('one two three')).toBe(3);
    });

    it('deve lidar com espaços extras', () => {
      expect(countWords('  hello   world  ')).toBe(2);
    });

    it('deve retornar 0 para strings vazias', () => {
      expect(countWords('')).toBe(0);
      expect(countWords('   ')).toBe(0);
    });

    it('deve retornar 0 para tipos não-string', () => {
      expect(countWords(null)).toBe(0);
      expect(countWords(123)).toBe(0);
    });
  });

  describe('trimExtraSpaces', () => {
    it('deve remover espaços extras', () => {
      expect(trimExtraSpaces('  hello   world  ')).toBe('hello world');
    });

    it('deve lidar com strings sem espaços extras', () => {
      expect(trimExtraSpaces('hello world')).toBe('hello world');
    });

    it('deve lidar com strings vazias', () => {
      expect(trimExtraSpaces('')).toBe('');
    });

    it('deve retornar entrada original para tipos não-string', () => {
      expect(trimExtraSpaces(123)).toBe(123);
    });
  });
});
