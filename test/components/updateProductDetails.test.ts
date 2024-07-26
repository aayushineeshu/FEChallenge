import "@testing-library/jest-dom";
import { updateProductDetails } from "../../src/components/updateProductDetails";
import { mockProducts, setupDOM } from "../../src/utils/test-utils";

describe("updateProductDetails", () => {
  beforeEach(() => {
    setupDOM();
  });

  test("updates product details correctly", async () => {
    const product = mockProducts["001"]; // Ensure this key exists in your mockProducts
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

    // Wrap the updateProductDetails call in a Promise to handle requestAnimationFrame
    await new Promise<void>((resolve) => {
      updateProductDetails(
        product,
        productName,
        productPrice,
        productImage,
        buyButton
      );
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          resolve();
        });
      });
    });

    expect(productName.textContent).toBe(
      `BOOMSTER Go (${product.productVariant})`
    );
    expect(productPrice.textContent).toBe(
      `€${(product.productPrice / 100).toFixed(2)}`
    );
    expect(productImage.src).toContain(product.imageUrl);
    expect(buyButton.disabled).toBe(!product.inStock);
  });
});
