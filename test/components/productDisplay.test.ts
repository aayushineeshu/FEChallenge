import "@testing-library/jest-dom";
import { productDisplay } from "../../src/components/productDisplay";
import { ProductInterface } from "../../src/interface/productInterfaces";
import products from "../../src/data/products.json";
import { fireEvent, waitFor } from "@testing-library/dom";
import { setupDOM } from "../../src/utils/test-utils";

// Mock data
const mockProducts: Record<string, ProductInterface> = products;
const mockEmptyProducts: Record<string, ProductInterface> = {};

// Set up the initial DOM structure for testing
beforeEach(() => setupDOM());

describe("ProductDisplay", () => {
  test("handles no products gracefully", async () => {
    // Ensure the mock empty products are used
    (globalThis as any).products = mockEmptyProducts;

    // Reinitialize ProductDisplay after setting the mock products
    productDisplay(".product-details", mockEmptyProducts);

    const productNameElement = document.querySelector(".product-details__name");

    // Log values for debugging
    await waitFor(() => {
      // Use .toBeEmptyDOMElement() matcher to check for empty content
      expect(productNameElement).toBeEmptyDOMElement();
      expect(
        document.querySelector(".product-details__price")
      ).toBeEmptyDOMElement();
      expect(
        (document.querySelector(".product-details__image") as HTMLImageElement)
          ?.src
      ).toMatch(/\/$/);
      expect(
        (document.querySelector(".button") as HTMLButtonElement).disabled
      ).toBe(true);
      expect(document.querySelector(".color-swatches")).toBeEmptyDOMElement();
    });
  });

  test("initializes with the first product", async () => {
    productDisplay(".product-details", mockProducts);

    const firstProduct = mockProducts[Object.keys(mockProducts)[0]];

    await waitFor(() => {
      // Update the expected text to include the prefix added by `updateProductDetails`
      expect(
        document.querySelector(".product-details__name")?.textContent
      ).toBe(`BOOMSTER Go (${firstProduct.productVariant})`);
      expect(
        document.querySelector(".product-details__price")?.textContent
      ).toBe(`€${(firstProduct.productPrice / 100).toFixed(2)}`);
    });

    const imageElement = document.querySelector(
      ".product-details__image"
    ) as HTMLImageElement;
    expect(imageElement.src).toContain(firstProduct.imageUrl);
    expect(
      (document.querySelector(".button") as HTMLButtonElement).disabled
    ).toBe(!firstProduct.inStock);
  });

  test("creates color swatches for all products", () => {
    productDisplay(".product-details", mockProducts);

    const swatches = document.querySelectorAll(".color-swatch");
    expect(swatches.length).toBe(Object.keys(mockProducts).length);
  });

  test("updates product details when a color swatch is clicked", async () => {
    productDisplay(".product-details", mockProducts);

    const swatch = document.querySelector('[data-key="002"]');
    if (swatch) fireEvent.click(swatch);

    await waitFor(() => {
      const product = mockProducts["002"];
      // Update the expected text to include the prefix added by `updateProductDetails`
      expect(
        document.querySelector(".product-details__name")?.textContent
      ).toBe(`BOOMSTER Go (${product.productVariant})`);
      expect(
        document.querySelector(".product-details__price")?.textContent
      ).toBe(`€${(product.productPrice / 100).toFixed(2)}`);
    });

    const imageElement = document.querySelector(
      ".product-details__image"
    ) as HTMLImageElement;
    expect(imageElement.src).toContain(mockProducts["002"].imageUrl);
    expect(
      (document.querySelector(".button") as HTMLButtonElement).disabled
    ).toBe(!mockProducts["002"].inStock);
  });

  test("disables buy button when product is out of stock", async () => {
    productDisplay(".product-details", mockProducts);

    const swatch = document.querySelector('[data-key="002"]');
    if (swatch) {
      fireEvent.click(swatch);
    } else {
      console.error("Swatch with key 002 not found");
    }

    // Use a timeout to wait for requestAnimationFrame to finish
    await new Promise((resolve) => setTimeout(resolve, 0));

    await waitFor(() => {
      const buyButton = document.querySelector(".button") as HTMLButtonElement;
      if (buyButton) {
        expect(buyButton.disabled).toBe(true);
      } else {
        console.error("Buy button not found");
      }
    });
  });

  test("sets the active class on the selected color swatch", () => {
    productDisplay(".product-details", mockProducts);

    const swatch = document.querySelector('[data-key="003"]');
    if (swatch) fireEvent.click(swatch);

    const activeSwatch = document.querySelector(".color-swatch.active");
    expect(activeSwatch?.getAttribute("data-key")).toBe("003");
  });

  test("has correct ARIA attributes and roles", () => {
    productDisplay(".product-details", mockProducts);

    const productDetails = document.querySelector(".product-details");
    const productName = document.querySelector(".product-details__name");
    const productPrice = document.querySelector(".product-details__price");
    const buyButton = document.querySelector(".button");
    const colorSwatches = document.querySelector(".color-swatches");

    expect(productDetails?.getAttribute("aria-labelledby")).toBe(
      "product-name"
    );
    expect(productPrice?.getAttribute("aria-live")).toBe("polite");
    expect(buyButton?.getAttribute("aria-live")).toBe("polite");
    expect(colorSwatches?.getAttribute("aria-label")).toBe("Color Swatches");
  });

  test("updates product details with minimal reflows", () => {
    productDisplay(".product-details", mockProducts);

    const spy = jest.spyOn(document.body, "offsetHeight", "get");
    const firstSwatch = document.querySelector(".color-swatch");
    if (firstSwatch) {
      fireEvent.click(firstSwatch);
    }
    expect(spy.mock.calls.length).toBeLessThanOrEqual(2);
    spy.mockRestore();
  });

  test("handles invalid product key gracefully", () => {
    productDisplay(".product-details", mockProducts);

    const invalidKey = "999";
    const originalProductName =
      document.querySelector(".product-details__name")?.textContent || "";

    const originalWarn = console.warn;
    console.warn = jest.fn();

    const swatch = document.createElement("div");
    swatch.classList.add("color-swatch");
    swatch.setAttribute("data-key", invalidKey);
    document.querySelector(".color-swatches")?.appendChild(swatch);

    fireEvent.click(swatch);

    expect(document.querySelector(".product-details__name")?.textContent).toBe(
      originalProductName
    );

    console.warn = originalWarn;
  });
});
