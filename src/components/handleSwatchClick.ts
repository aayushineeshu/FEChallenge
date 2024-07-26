// handleSwatchClick.ts

import { ProductInterface } from "../utils/productInterfaces";
import { updateProductDetails } from "./updateProductDetails";
import { setActiveSwatch } from "./setActiveSwatch";

export function handleSwatchClick(
  event: Event,
  products: Record<string, ProductInterface>,
  colorSwatches: HTMLElement,
  productName: HTMLElement,
  productPrice: HTMLElement,
  productImage: HTMLImageElement,
  buyButton: HTMLButtonElement
): void {
  const target = event.target as HTMLElement;
  const key = target.closest(".color-swatch")?.getAttribute("data-key");

  if (key && products[key]) {
    setActiveSwatch(key, colorSwatches);
    updateProductDetails(
      products[key],
      productName,
      productPrice,
      productImage,
      buyButton
    );
  } else {
    console.warn(`Invalid product key: ${key}`);
  }
}
