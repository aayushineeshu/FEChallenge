import "@testing-library/jest-dom";
import { createColorSwatches } from "../../src/components/createColorSwatches";
import { mockProducts, setupDOM } from "../../src/utils/test-utils";

describe("createColorSwatches", () => {
  beforeEach(() => setupDOM());

  test("creates color swatches for all products", () => {
    const colorSwatches = document.querySelector(
      ".color-swatches"
    ) as HTMLElement;
    const productName = document.querySelector(
      ".product-details__name"
    ) as HTMLElement;
    const productPrice = document.querySelector(
      ".product-details__price"
    ) as HTMLElement;
    const productImage = document.querySelector(
      ".product-details__image"
    ) as HTMLImageElement;
    const buyButton = document.querySelector(".button") as HTMLButtonElement;

    // Clear existing swatches if any
    colorSwatches.innerHTML = "";

    createColorSwatches(
      mockProducts,
      colorSwatches,
      productName,
      productPrice,
      productImage,
      buyButton
    );

    const swatches = document.querySelectorAll(".color-swatch");
    expect(swatches.length).toBe(Object.keys(mockProducts).length);
  });
});
