import { describe, test, expect } from "vitest";
import { Rating } from "~/Domain/models/Review/Rating/Rating";

describe("Rating", () => {
  describe("constructor", () => {
    test("有効な値（MIN）の場合、インスタンスが生成されること", () => {
      // Arrange & Act
      const rating = new Rating(Rating.MIN);

      // Assert
      expect(rating.value).toBe(Rating.MIN);
    });

    test("有効な値（MAX）の場合、インスタンスが生成されること", () => {
      // Arrange & Act
      const rating = new Rating(Rating.MAX);

      // Assert
      expect(rating.value).toBe(Rating.MAX);
    });

    test("有効な中間値の場合、インスタンスが生成されること", () => {
      // Arrange & Act
      const rating = new Rating(3);

      // Assert
      expect(rating.value).toBe(3);
    });

    test("MINより小さい値の場合、エラーがスローされること", () => {
      // Arrange & Act & Assert
      expect(() => new Rating(Rating.MIN - 1)).toThrow(
        `評価は${Rating.MIN}から${Rating.MAX}の範囲でなければなりません`,
      );
    });

    test("MAXより大きい値の場合、エラーがスローされること", () => {
      // Arrange & Act & Assert
      expect(() => new Rating(Rating.MAX + 1)).toThrow(
        `評価は${Rating.MIN}から${Rating.MAX}の範囲でなければなりません`,
      );
    });

    test("小数値の場合、エラーがスローされること", () => {
      // Arrange & Act & Assert
      expect(() => new Rating(3.5)).toThrow("評価は整数値でなければなりません");
    });

    test("負の小数値の場合、エラーがスローされること", () => {
      // Arrange & Act & Assert
      expect(() => new Rating(-0.5)).toThrow(
        "評価は整数値でなければなりません",
      );
    });
  });

  describe("equals", () => {
    test("同じ値を持つRating同士の場合、trueを返すこと", () => {
      // Arrange
      const rating1 = new Rating(3);
      const rating2 = new Rating(3);

      // Act
      const result = rating1.equals(rating2);

      // Assert
      expect(result).toBe(true);
    });

    test("異なる値を持つRating同士の場合、falseを返すこと", () => {
      // Arrange
      const rating1 = new Rating(3);
      const rating2 = new Rating(4);

      // Act
      const result = rating1.equals(rating2);

      // Assert
      expect(result).toBe(false);
    });
  });

  describe("getQualityFactor", () => {
    test("MIN値の場合、0を返すこと", () => {
      // Arrange
      const rating = new Rating(Rating.MIN);

      // Act
      const result = rating.getQualityFactor();

      // Assert
      expect(result).toBe(0);
    });

    test("MAX値の場合、1を返すこと", () => {
      // Arrange
      const rating = new Rating(Rating.MAX);

      // Act
      const result = rating.getQualityFactor();

      // Assert
      expect(result).toBe(1);
    });

    test("中間値の場合、正しい品質係数を返すこと", () => {
      // Arrange
      const rating = new Rating(3);

      // Act
      const result = rating.getQualityFactor();

      // Assert
      // (3 - 1) / (5 - 1) = 2 / 4 = 0.5
      expect(result).toBe(0.5);
    });
  });
});
