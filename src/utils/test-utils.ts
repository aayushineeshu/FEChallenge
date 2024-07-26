import { ProductInterface } from "../interface/productInterfaces";
import products from "../data/products.json";

export const mockProducts: Record<string, ProductInterface> = products;

export function setupDOM() {
  document.body.innerHTML = `
    <div class="product-card">
      <div class="product-details" aria-labelledby="product-name">
        <img src="" alt="Product Image" class="product-details__image" />
        <h1 id="product-name" class="product-details__name"></h1>
        <span class="price product-details__price" aria-live="polite"></span>
        <div class="color-swatches" aria-label="Color Swatches"></div>
        <button class="button" aria-live="polite">Buy now</button>
      </div>
    </div>
  `;
}
