import { updateProductDetails } from "./updateProductDetails";
import { renderEmptyState } from "./renderEmptyState";
import { createColorSwatches } from "./createColorSwatches";
import { handleSwatchClick } from "./handleSwatchClick";
import { setActiveSwatch } from "./setActiveSwatch";
import { ProductInterface } from "../utils/productInterfaces";

export function productDisplay(
  productDetailsSelector: string,
  products: Record<string, ProductInterface>
): void {
  const productDetails = document.querySelector(
    productDetailsSelector
  ) as HTMLElement;
  const colorSwatches = productDetails.querySelector(
    ".color-swatches"
  ) as HTMLElement;

  if (Object.keys(products).length === 0) {
    renderEmptyState(productDetails, colorSwatches);
    return;
  }

  const currentProductKey = Object.keys(products)[0];
  initProductDisplay(
    products,
    currentProductKey,
    productDetails.querySelector(".product-details__name") as HTMLElement,
    productDetails.querySelector(".product-details__price") as HTMLElement,
    productDetails.querySelector(".product-details__image") as HTMLImageElement,
    productDetails.querySelector(".button") as HTMLButtonElement,
    colorSwatches
  );
}

function initProductDisplay(
  products: Record<string, ProductInterface>,
  currentProductKey: string,
  productName: HTMLElement,
  productPrice: HTMLElement,
  productImage: HTMLImageElement,
  buyButton: HTMLButtonElement,
  colorSwatches: HTMLElement
): void {
  createColorSwatches(
    products,
    colorSwatches,
    productName,
    productPrice,
    productImage,
    buyButton
  );
  setActiveSwatch(currentProductKey, colorSwatches);
  updateProductDetails(
    products[currentProductKey],
    productName,
    productPrice,
    productImage,
    buyButton
  );
}
