import { updateProductDetails } from "./updateProductDetails";
import { ProductInterface } from "../utils/productInterfaces";

export function renderEmptyState(
  productDetails: HTMLElement,
  colorSwatches: HTMLElement
): void {
  const productName = productDetails.querySelector(
    ".product-details__name"
  ) as HTMLElement;
  const productPrice = productDetails.querySelector(
    ".product-details__price"
  ) as HTMLElement;
  const productImage = productDetails.querySelector(
    ".product-details__image"
  ) as HTMLImageElement;
  const buyButton = productDetails.querySelector(
    ".button"
  ) as HTMLButtonElement;

  // Call updateProductDetails with null to clear the details
  updateProductDetails(
    null,
    productName,
    productPrice,
    productImage,
    buyButton
  );

  // Clear color swatches
  colorSwatches.innerHTML = "";
}
