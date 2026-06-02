export type Category = 'all' | 'sneakers' | 'clothes';

export interface Product {
  id: number;
  name: string;
  category: 'sneakers' | 'clothes';
  price: number; // raw number for operations, format as currency in UI
  img: string;
  description: string;
  sizes: string[];
  color: string;
  rating: number;
  material: string;
}

export interface CartItem {
  id: string; // unique cart item id (productId + size)
  product: Product;
  quantity: number;
  selectedSize: string;
}

export interface OrderDetails {
  customerName: string;
  phone: string;
  deliveryAddress: string;
  notes?: string;
}
