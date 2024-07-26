import "@testing-library/jest-dom";
import { renderEmptyState } from "../../src/components/renderEmptyState";
import { setupDOM } from "../../src/utils/test-utils";
import { waitFor } from "@testing-library/dom";

describe("renderEmptyState", () => {
  beforeEach(() => setupDOM());

  test("renders empty state correctly", async () => {
    const productDetails = document.querySelector(
      ".product-details"
    ) as HTMLElement;
    const colorSwatches = document.querySelector(
      ".color-swatches"
    ) as HTMLElement;

    renderEmptyState(productDetails, colorSwatches);

    // Wait for DOM updates
    await waitFor(() => {
      // Check if product details elements are empty
      expect(
        document.querySelector(".product-details__name")
      ).toBeEmptyDOMElement();
      expect(
        document.querySelector(".product-details__price")
      ).toBeEmptyDOMElement();

      // Check if image src is empty; adjust for environment defaults
      const imageElement = document.querySelector(
        ".product-details__image"
      ) as HTMLImageElement;
      expect(imageElement.src).toMatch(/data:,|http:\/\/localhost\/$/);

      // Check if the button is disabled
      const buttonElement = document.querySelector(
        ".button"
      ) as HTMLButtonElement;
      expect(buttonElement.disabled).toBe(true);

      // Check if color swatches are empty
      expect(colorSwatches).toBeEmptyDOMElement();
    });
  });
});
