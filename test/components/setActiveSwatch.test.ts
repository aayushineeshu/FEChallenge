import "@testing-library/jest-dom";
import { setActiveSwatch } from "../../src/components/setActiveSwatch";
import { setupDOM } from "../../src/utils/test-utils";

describe("setActiveSwatch", () => {
  beforeEach(() => {
    setupDOM();

    // Insert color swatches dynamically for testing
    const colorSwatches = document.querySelector(
      ".color-swatches"
    ) as HTMLElement;
    colorSwatches.innerHTML = `
      <div class="color-swatch" data-key="001"></div>
      <div class="color-swatch" data-key="002"></div>
      <div class="color-swatch" data-key="003"></div>
    `;
  });

  test("sets the active class on the selected color swatch", () => {
    const colorSwatches = document.querySelector(
      ".color-swatches"
    ) as HTMLElement;

    // Set the active swatch to '003'
    setActiveSwatch("003", colorSwatches);

    // Verify that the swatch with data-key '003' is active
    const activeSwatch = document.querySelector(".color-swatch.active");
    expect(activeSwatch?.getAttribute("data-key")).toBe("003");
  });

  test("sets no active class when invalid key is provided", () => {
    const colorSwatches = document.querySelector(
      ".color-swatches"
    ) as HTMLElement;

    // Set an invalid key
    setActiveSwatch("999", colorSwatches);

    // Verify that no swatch is active
    const activeSwatch = document.querySelector(".color-swatch.active");
    expect(activeSwatch).toBeNull();
  });
});
