export interface Product {
  id: number;
  code: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  specifications?: {
    key: string;
    value: string;
  }[];
}
