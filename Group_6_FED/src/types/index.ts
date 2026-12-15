// Types
export const COMIC_CONDITIONS = [
  "As New",
  "Fine",
  "Near Fine",
  "Very Good",
  "Good",
  "Fair",
  "Poor",
] as const;

export type ComicCondition = (typeof COMIC_CONDITIONS)[number];

export const COMIC_CATEGORIES = [
  "Superhero",
  "Manga",
  "Graphic Novel",
  "Fantasy",
  "Sci-Fi",
  "Horror",
  "Humor",
  "Adventure",
  "Biography",
  "Western",
] as const;

export type ComicCategory = (typeof COMIC_CATEGORIES)[number];

export const MEMBERSHIP_STATUSES = ["Active", "Expired", "None"] as const;

export type MembershipStatus = (typeof MEMBERSHIP_STATUSES)[number];

export type OrderStatus = "New" | "Processing" | "Completed" | "Cancelled";

// Interfaces

export interface ComicBook {
  id: string;
  title: string;
  author: string;
  publisher: string;
  publicationYear: number;
  condition: ComicCondition;
  price: number; // EUR
  category: ComicCategory;
  stock: number;
}
export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  membershipStatus: MembershipStatus;
  joinedDate: string; // ISO date, YYYY-MM-DD
}

export interface OrderItem {
  comicId: string;
  quantity: number;
  unitPrice: number; // price at time of order
}

export interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  status: OrderStatus;
  date: string; // ISO date, YYYY-MM-DD
  totalPrice: number;
}

export interface AppState {
  comics: ComicBook[];
  customers: Customer[];
  orders: Order[];
}

export { mockComics, mockCustomers, mockOrders } from "../data/mockData";
