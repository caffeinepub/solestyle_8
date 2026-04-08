import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export type Timestamp = bigint;
export interface ShippingAddress {
    country: string;
    city: string;
    postalCode: string;
    fullName: string;
    state: string;
    addressLine1: string;
    addressLine2: string;
    phone: string;
}
export interface ShoeFilter {
    sortOrder?: SortOrder;
    size?: string;
    shoeType?: ShoeType;
    maxPrice?: bigint;
    availability?: Availability;
    category?: Category;
    minPrice?: bigint;
}
export interface Order {
    id: OrderId;
    status: OrderStatus;
    userId: UserId;
    createdAt: Timestamp;
    shippingAddress: ShippingAddress;
    items: Array<OrderLineItem>;
    totalPrice: bigint;
}
export interface OrderLineItem {
    shoeId: ShoeId;
    size: string;
    shoeName: string;
    quantity: bigint;
    unitPrice: bigint;
}
export type UserId = Principal;
export interface Shoe {
    id: ShoeId;
    originalPrice: bigint;
    name: string;
    createdAt: Timestamp;
    shoeType: ShoeType;
    description: string;
    discountPercent: bigint;
    sizes: Array<SizeEntry>;
    availability: Availability;
    isFeatured: boolean;
    category: Category;
    isDealsOfTheDay: boolean;
    salePrice: bigint;
    brand: string;
    colors: Array<string>;
    images: Array<ExternalBlob>;
}
export interface SizeEntry {
    size: string;
    available: boolean;
}
export interface ShoeInput {
    originalPrice: bigint;
    name: string;
    shoeType: ShoeType;
    description: string;
    discountPercent: bigint;
    sizes: Array<SizeEntry>;
    availability: Availability;
    isFeatured: boolean;
    category: Category;
    isDealsOfTheDay: boolean;
    salePrice: bigint;
    brand: string;
    colors: Array<string>;
    images: Array<ExternalBlob>;
}
export interface DealInput {
    startTime: Timestamp;
    shoeId: ShoeId;
    endTime: Timestamp;
    discountPercent: bigint;
}
export interface Deal {
    id: DealId;
    startTime: Timestamp;
    shoeId: ShoeId;
    endTime: Timestamp;
    discountPercent: bigint;
    isActive: boolean;
}
export type ShoeId = bigint;
export interface CartItemInput {
    shoeId: ShoeId;
    size: string;
    quantity: bigint;
}
export type CartItemId = bigint;
export interface CartItem {
    id: CartItemId;
    shoeId: ShoeId;
    userId: UserId;
    size: string;
    quantity: bigint;
}
export type DealId = bigint;
export type OrderId = bigint;
export enum Availability {
    OutOfStock = "OutOfStock",
    LowStock = "LowStock",
    InStock = "InStock"
}
export enum Category {
    Men = "Men",
    Kids = "Kids",
    Women = "Women",
    Unisex = "Unisex"
}
export enum OrderStatus {
    Delivered = "Delivered",
    Confirmed = "Confirmed",
    Cancelled = "Cancelled",
    Shipped = "Shipped",
    Pending = "Pending"
}
export enum ShoeType {
    Basketball = "Basketball",
    Tennis = "Tennis",
    Sport = "Sport",
    Football = "Football",
    Formal = "Formal",
    Hiking = "Hiking",
    Running = "Running",
    Training = "Training",
    Casual = "Casual"
}
export enum SortOrder {
    DiscountDesc = "DiscountDesc",
    PriceDesc = "PriceDesc",
    PriceAsc = "PriceAsc",
    Newest = "Newest"
}
export interface backendInterface {
    addAdmin(newAdmin: UserId): Promise<void>;
    addToCart(input: CartItemInput): Promise<CartItem>;
    adminCreateDeal(input: DealInput): Promise<Deal>;
    adminCreateShoe(input: ShoeInput): Promise<Shoe>;
    adminDeleteDeal(id: DealId): Promise<boolean>;
    adminDeleteShoe(id: ShoeId): Promise<boolean>;
    adminListAllOrders(): Promise<Array<Order>>;
    adminSetDealActive(id: DealId, isActive: boolean): Promise<boolean>;
    adminUpdateDeal(id: DealId, input: DealInput): Promise<Deal | null>;
    adminUpdateOrderStatus(orderId: OrderId, status: OrderStatus): Promise<Order | null>;
    adminUpdateShoe(id: ShoeId, input: ShoeInput): Promise<Shoe | null>;
    clearMyCart(): Promise<void>;
    createOrder(shippingAddress: ShippingAddress): Promise<Order>;
    filterShoes(filter: ShoeFilter): Promise<Array<Shoe>>;
    getDeal(id: DealId): Promise<Deal | null>;
    getMyCart(): Promise<Array<CartItem>>;
    getMyOrder(orderId: OrderId): Promise<Order | null>;
    getShoe(id: ShoeId): Promise<Shoe | null>;
    isAdmin(): Promise<boolean>;
    listActiveDeals(): Promise<Array<Deal>>;
    listAdmins(): Promise<Array<UserId>>;
    listAllDeals(): Promise<Array<Deal>>;
    listDealsOfTheDay(): Promise<Array<Shoe>>;
    listFeaturedShoes(): Promise<Array<Shoe>>;
    listMyOrders(): Promise<Array<Order>>;
    listShoes(): Promise<Array<Shoe>>;
    listShoesByCategory(category: Category): Promise<Array<Shoe>>;
    listShoesByType(shoeType: ShoeType): Promise<Array<Shoe>>;
    removeAdmin(target: UserId): Promise<void>;
    removeFromCart(itemId: CartItemId): Promise<boolean>;
    updateCartItemQuantity(itemId: CartItemId, quantity: bigint): Promise<CartItem | null>;
}
