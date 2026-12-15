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

// Mock data

export const mockComics: ComicBook[] = [
  {
    id: "c1",
    title: "Watchmen",
    author: "Alan Moore",
    publisher: "DC Comics",
    publicationYear: 1987,
    condition: "Fair",
    price: 24.5,
    category: "Graphic Novel",
    stock: 2,
  },
  {
    id: "c2",
    title: "The Dark Knight Returns",
    author: "Frank Miller",
    publisher: "DC Comics",
    publicationYear: 1986,
    condition: "Fine",
    price: 22.0,
    category: "Superhero",
    stock: 3,
  },
  {
    id: "c3",
    title: "Maus",
    author: "Art Spiegelman",
    publisher: "Pantheon",
    publicationYear: 1991,
    condition: "Near Fine",
    price: 28.0,
    category: "Graphic Novel",
    stock: 1,
  },
  {
    id: "c4",
    title: "The Amazing Spider-Man #300",
    author: "David Michelinie",
    publisher: "Marvel",
    publicationYear: 1988,
    condition: "Good",
    price: 85.0,
    category: "Superhero",
    stock: 1,
  },
  {
    id: "c5",
    title: "X-Men: Days of Future Past",
    author: "Chris Claremont",
    publisher: "Marvel",
    publicationYear: 1981,
    condition: "Fine",
    price: 18.5,
    category: "Superhero",
    stock: 2,
  },
  {
    id: "c6",
    title: "The Sandman Vol. 1: Preludes & Nocturnes",
    author: "Neil Gaiman",
    publisher: "Vertigo",
    publicationYear: 1991,
    condition: "Near Fine",
    price: 19.9,
    category: "Fantasy",
    stock: 3,
  },
  {
    id: "c7",
    title: "Akira Vol. 1",
    author: "Katsuhiro Otomo",
    publisher: "Epic Comics",
    publicationYear: 1988,
    condition: "Fair",
    price: 32.0,
    category: "Manga",
    stock: 2,
  },
  {
    id: "c8",
    title: "Tintin: The Blue Lotus",
    author: "Hergé",
    publisher: "Casterman",
    publicationYear: 1983,
    condition: "Good",
    price: 14.0,
    category: "Adventure",
    stock: 4,
  },
  {
    id: "c9",
    title: "Asterix the Gaul",
    author: "René Goscinny & Albert Uderzo",
    publisher: "Dargaud",
    publicationYear: 1969,
    condition: "Fine",
    price: 12.5,
    category: "Humor",
    stock: 3,
  },
  {
    id: "c10",
    title: "Batman: Year One",
    author: "Frank Miller",
    publisher: "DC Comics",
    publicationYear: 1987,
    condition: "Fair",
    price: 16.0,
    category: "Superhero",
    stock: 2,
  },
  {
    id: "c11",
    title: "V for Vendetta",
    author: "Alan Moore",
    publisher: "DC Comics",
    publicationYear: 1989,
    condition: "Near Fine",
    price: 21.0,
    category: "Sci-Fi",
    stock: 2,
  },
  {
    id: "c12",
    title: "Saga Vol. 1",
    author: "Brian K. Vaughan",
    publisher: "Image Comics",
    publicationYear: 2012,
    condition: "As New",
    price: 11.9,
    category: "Sci-Fi",
    stock: 5,
  },
  {
    id: "c13",
    title: "Persepolis",
    author: "Marjane Satrapi",
    publisher: "Pantheon",
    publicationYear: 2003,
    condition: "Near Fine",
    price: 17.5,
    category: "Biography",
    stock: 2,
  },
  {
    id: "c14",
    title: "Hellboy: Seed of Destruction",
    author: "Mike Mignola",
    publisher: "Dark Horse",
    publicationYear: 1994,
    condition: "Fine",
    price: 20.0,
    category: "Horror",
    stock: 2,
  },
  {
    id: "c15",
    title: "Dragon Ball Vol. 1",
    author: "Akira Toriyama",
    publisher: "Viz Media",
    publicationYear: 2003,
    condition: "Fair",
    price: 9.9,
    category: "Manga",
    stock: 6,
  },
  {
    id: "c16",
    title: "One Piece Vol. 1",
    author: "Eiichiro Oda",
    publisher: "Viz Media",
    publicationYear: 2003,
    condition: "Near Fine",
    price: 9.5,
    category: "Manga",
    stock: 5,
  },
  {
    id: "c17",
    title: "Fantastic Four #52",
    author: "Stan Lee",
    publisher: "Marvel",
    publicationYear: 1966,
    condition: "Poor",
    price: 150.0,
    category: "Superhero",
    stock: 1,
  },
  {
    id: "c18",
    title: "The Walking Dead Vol. 1",
    author: "Robert Kirkman",
    publisher: "Image Comics",
    publicationYear: 2004,
    condition: "Fine",
    price: 13.0,
    category: "Horror",
    stock: 3,
  },
  {
    id: "c19",
    title: "Calvin and Hobbes",
    author: "Bill Watterson",
    publisher: "Andrews McMeel",
    publicationYear: 1987,
    condition: "Good",
    price: 10.5,
    category: "Humor",
    stock: 4,
  },
  {
    id: "c20",
    title: "Lucky Luke: Daisy Town",
    author: "Morris",
    publisher: "Dupuis",
    publicationYear: 1983,
    condition: "Good",
    price: 8.0,
    category: "Western",
    stock: 3,
  },
];

export const mockCustomers: Customer[] = [
  {
    id: "cu1",
    name: "Aino Virtanen",
    email: "aino.virtanen@example.com",
    phone: "+358 40 123 4567",
    membershipStatus: "Active",
    joinedDate: "2023-03-12",
  },
  {
    id: "cu2",
    name: "Mikko Korhonen",
    email: "mikko.korhonen@example.com",
    phone: "+358 41 234 5678",
    membershipStatus: "Active",
    joinedDate: "2024-01-20",
  },
  {
    id: "cu3",
    name: "Laura Nieminen",
    email: "laura.nieminen@example.com",
    phone: "+358 50 345 6789",
    membershipStatus: "Expired",
    joinedDate: "2022-09-05",
  },
  {
    id: "cu4",
    name: "Juha Mäkelä",
    email: "juha.makela@example.com",
    phone: "+358 44 456 7890",
    membershipStatus: "None",
    joinedDate: "2025-06-18",
  },
  {
    id: "cu5",
    name: "Sofia Lehtonen",
    email: "sofia.lehtonen@example.com",
    phone: "+358 45 567 8901",
    membershipStatus: "Active",
    joinedDate: "2025-11-02",
  },
];

export const mockOrders: Order[] = [
  {
    id: "o1",
    customerId: "cu1",
    items: [
      { comicId: "c1", quantity: 1, unitPrice: 24.5 },
      { comicId: "c10", quantity: 1, unitPrice: 16.0 },
    ],
    status: "Completed",
    date: "2026-11-03",
    totalPrice: 40.5,
  },
  {
    id: "o2",
    customerId: "cu2",
    items: [
      { comicId: "c15", quantity: 2, unitPrice: 9.9 },
      { comicId: "c16", quantity: 1, unitPrice: 9.5 },
    ],
    status: "Completed",
    date: "2026-11-10",
    totalPrice: 29.3,
  },
  {
    id: "o3",
    customerId: "cu3",
    items: [{ comicId: "c4", quantity: 1, unitPrice: 85.0 }],
    status: "Processing",
    date: "2026-11-18",
    totalPrice: 85.0,
  },
  {
    id: "o4",
    customerId: "cu5",
    items: [
      { comicId: "c6", quantity: 1, unitPrice: 19.9 },
      { comicId: "c12", quantity: 2, unitPrice: 11.9 },
      { comicId: "c20", quantity: 1, unitPrice: 8.0 },
    ],
    status: "New",
    date: "2026-11-25",
    totalPrice: 51.7,
  },
  {
    id: "o5",
    customerId: "cu4",
    items: [{ comicId: "c17", quantity: 1, unitPrice: 150.0 }],
    status: "Cancelled",
    date: "2026-11-28",
    totalPrice: 150.0,
  },
];
