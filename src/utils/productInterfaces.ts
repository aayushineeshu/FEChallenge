export interface ProductInterface {
    productVariant: string; // Use this for supporting multiple languages productVariant: Record<string, string>;
    productColour: string;
    productPrice: number;
    inStock: boolean;
    imageUrl: string;
  }