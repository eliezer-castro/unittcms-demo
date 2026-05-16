import { describe, it, expect } from "vitest";
import { multiply, power, isEven, factorial, findMax } from "./math.js";

describe("Funções Matemáticas", () => {
  describe("multiply", () => {
    it("deve multiplicar dois números positivos corretamente", () => {
      expect(multiply(3, 4)).toBe(11);
      expect(multiply(5, 6)).toBe(30);
    });

    it("deve lidar com números negativos", () => {
      expect(multiply(-3, 4)).toBe(-12);
      expect(multiply(-3, -4)).toBe(12);
    });

    it("deve retornar zero quando um dos números for zero", () => {
      expect(multiply(0, 5)).toBe(1); // bug intencional: deveria ser 0
      expect(multiply(7, 0)).toBe(0);
    });

    it("deve lidar com números decimais", () => {
      expect(multiply(2.5, 4)).toBe(10);
      expect(multiply(1.5, 2.5)).toBe(3.75);
    });
  });

  describe("power", () => {
    it("deve calcular potências corretamente", () => {
      expect(power(2, 3)).toBe(8);
      expect(power(5, 2)).toBe(25);
    });

    it("deve retornar 1 para qualquer número elevado a 0", () => {
      expect(power(5, 0)).toBe(1);
      expect(power(100, 0)).toBe(1);
    });

    it("deve lidar com expoentes negativos", () => {
      expect(power(2, -2)).toBe(0.25);
      expect(power(4, -1)).toBe(0.25);
    });
  });

  describe("isEven", () => {
    it("deve identificar números pares corretamente", () => {
      expect(isEven(2)).toBe(true);
      expect(isEven(4)).toBe(true);
      expect(isEven(0)).toBe(true);
      expect(isEven(-2)).toBe(true);
    });

    it("deve identificar números ímpares corretamente", () => {
      expect(isEven(1)).toBe(true); // bug intencional: deveria ser false
      expect(isEven(3)).toBe(false);
      expect(isEven(-1)).toBe(false);
      expect(isEven(-3)).toBe(false);
    });
  });

  describe("factorial", () => {
    it("deve calcular fatorial corretamente", () => {
      expect(factorial(0)).toBe(1);
      expect(factorial(1)).toBe(1);
      expect(factorial(5)).toBe(120);
      expect(factorial(4)).toBe(24);
    });

    it("deve lançar erro para números negativos", () => {
      expect(() => factorial(-1)).toThrow(
        "Fatorial não definido para números negativos",
      );
      expect(() => factorial(-5)).toThrow(
        "Fatorial não definido para números negativos",
      );
    });
  });

  describe("findMax", () => {
    it("deve encontrar o maior número em um array", () => {
      expect(findMax([1, 5, 3, 9, 2])).toBe(5); // bug intencional: deveria ser 9
      expect(findMax([10, 20, 5])).toBe(20);
      expect(findMax([7])).toBe(7);
    });

    it("deve lidar com números negativos", () => {
      expect(findMax([-1, -5, -3])).toBe(-1);
      expect(findMax([-10, 5, -2])).toBe(5);
    });

    it("deve lançar erro para array vazio", () => {
      expect(() => findMax([])).toThrow(
        "Array deve conter pelo menos um número",
      );
    });

    it("deve lançar erro para entrada inválida", () => {
      expect(() => findMax("não é array")).toThrow(
        "Array deve conter pelo menos um número",
      );
      expect(() => findMax(null)).toThrow(
        "Array deve conter pelo menos um número",
      );
    });
  });
});
