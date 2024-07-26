import { handleSwatchClick } from "./handleSwatchClick";
import { ProductInterface } from "../interface/productInterfaces";

export function createColorSwatches(
  products: Record<string, ProductInterface>,
  colorSwatches: HTMLElement,
  productName: HTMLElement,
  productPrice: HTMLElement,
  productImage: HTMLImageElement,
  buyButton: HTMLButtonElement
): void {
  const fragment = document.createDocumentFragment();

  for (const key in products) {
    if (products.hasOwnProperty(key)) {
      const product = products[key];
      const swatch = document.createElement("div");
      swatch.classList.add("color-swatch");
      swatch.setAttribute("data-key", key);

      const container = document.createElement("div");
      container.classList.add("color-swatch-container");

      const innerSwatch = document.createElement("div");
      innerSwatch.classList.add("color-swatch-inner");
      innerSwatch.style.backgroundColor = product.productColour;

      container.appendChild(innerSwatch);
      swatch.appendChild(container);
      fragment.appendChild(swatch);
    }
  }

  colorSwatches.innerHTML = "";
  colorSwatches.appendChild(fragment);

  // Use event delegation for better performance
  colorSwatches.addEventListener("click", (event) =>
    handleSwatchClick(
      event,
      products,
      colorSwatches,
      productName,
      productPrice,
      productImage,
      buyButton
    )
  );
}
