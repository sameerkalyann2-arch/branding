export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  currency: string;
  description: string;
  details: string;
  category: string;
  images: string[];
  metadata: {
    year: string;
    material: string;
    dimensions: string;
    origin: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}
