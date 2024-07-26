import { ProductInterface } from "../../src/interface/productInterfaces";

describe("Product Interface", () => {
  test("Product interface structure is correct", () => {
    const mockProduct: ProductInterface = {
      productVariant: "Test Product",
      productColour: "#FFFFFF",
      productPrice: 1000,
      inStock: true,
      imageUrl: "https://example.com/image.jpg",
    };

    expect(typeof mockProduct.productVariant).toBe("string");
    expect(typeof mockProduct.productColour).toBe("string");
    expect(typeof mockProduct.productPrice).toBe("number");
    expect(typeof mockProduct.inStock).toBe("boolean");
    expect(typeof mockProduct.imageUrl).toBe("string");
  });
});
