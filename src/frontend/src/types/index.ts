export type Category = "Men" | "Women" | "Kids" | "Unisex";
export type ShoeType =
  | "Running"
  | "Casual"
  | "Sport"
  | "Formal"
  | "Football"
  | "Basketball"
  | "Tennis"
  | "Training"
  | "Hiking";
export type Availability = "InStock" | "LowStock" | "OutOfStock";
export type SortOrder = "PriceAsc" | "PriceDesc" | "Newest" | "DiscountDesc";

export interface Shoe {
  id: string;
  name: string;
  brand: string;
  category: Category;
  shoeType: ShoeType;
  description: string;
  images: string[];
  originalPrice: number;
  salePrice: number;
  discountPercent: number;
  sizes: number[];
  colors: string[];
  availability: Availability;
  isFeatured: boolean;
  isDealsOfTheDay: boolean;
  createdAt: number;
}

export interface ShoeFilter {
  category?: Category;
  shoeType?: ShoeType;
  availability?: Availability;
  minPrice?: number;
  maxPrice?: number;
  size?: number;
  sortOrder?: SortOrder;
}

export interface CartItem {
  id: string;
  shoeId: string;
  size: number;
  quantity: number;
  name: string;
  price: number;
  originalPrice: number;
  image: string;
  brand: string;
}

export interface ShippingAddress {
  fullName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export type OrderStatus =
  | "Pending"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  status: OrderStatus;
  totalPrice: number;
  createdAt: number;
}
