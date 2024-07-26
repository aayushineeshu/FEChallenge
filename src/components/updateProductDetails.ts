import { ProductInterface } from "../interface/productInterfaces";

export function updateProductDetails(
  product: ProductInterface | null,
  productName: HTMLElement,
  productPrice: HTMLElement,
  productImage: HTMLImageElement,
  buyButton: HTMLButtonElement
): void {
  requestAnimationFrame(() => {
    if (product) {
      productName.textContent = `BOOMSTER Go (${product.productVariant})`;
      productPrice.textContent = `€${(product.productPrice / 100).toFixed(2)}`;
      productImage.src = product.imageUrl;
      buyButton.disabled = !product.inStock;
    } else {
      productName.textContent = "";
      productPrice.textContent = "";
      productImage.src = "";
      buyButton.disabled = true;
    }
  });
}
