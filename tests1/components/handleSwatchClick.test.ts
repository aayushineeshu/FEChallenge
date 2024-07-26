// handleSwatchClick.test.ts

import "@testing-library/jest-dom";
import { handleSwatchClick } from "../../src/components/handleSwatchClick";
import { setupDOM, mockProducts } from "../../src/utils/test-utils";
import { waitFor } from "@testing-library/dom";

describe("handleSwatchClick", () => {
  beforeEach(() => setupDOM());

  test("updates product details when a swatch is clicked", async () => {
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

    // Set up swatches in the DOM dynamically based on mockProducts
    colorSwatches.innerHTML = Object.keys(mockProducts)
      .map(
        (key) =>
          `<div class="color-swatch" data-key="${key}">Swatch ${key}</div>`
      )
      .join("");

    // Choose a product key to test
    const testKey = "002"; // Change this key to test different products
    const testProduct = mockProducts[testKey];
    const swatch = colorSwatches.querySelector(
      `.color-swatch[data-key="${testKey}"]`
    ) as HTMLElement;

    // Define a mock event
    const event = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      view: window,
    });

    // Log the initial state

    // Simulate the click event
    swatch.dispatchEvent(event);

    // Call the handler manually for testing purposes
    handleSwatchClick(
      event,
      mockProducts,
      colorSwatches,
      productName,
      productPrice,
      productImage,
      buyButton
    );

    // Wait for DOM updates
    await waitFor(() => {
      // Check if product details are updated
      expect(productName.textContent).toBe(
        `BOOMSTER Go (${testProduct.productVariant})`
      );
      expect(productPrice.textContent).toBe(
        `€${(testProduct.productPrice / 100).toFixed(2)}`
      );
      expect(productImage.src).toContain(testProduct.imageUrl);
      expect(buyButton.disabled).toBe(!testProduct.inStock);
    });
  });
});
