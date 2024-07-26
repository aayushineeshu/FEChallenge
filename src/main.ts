import "../styles.css"
import productsData from "./data/products.json";
import { productDisplay } from "./components/productDisplay";
import { ProductInterface } from "./interface/productInterfaces";

document.addEventListener("DOMContentLoaded", () => {
  productDisplay(
    ".product-details",
    productsData as Record<string, ProductInterface>
  );
});
