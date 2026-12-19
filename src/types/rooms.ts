export type RoomKind = "deluxe-king" | "deluxe-twin" | "executive" | "family" | "signature";

export interface Room {
  slug: string;
  name: string;
  category: string;
  price: number; // per night, in PKR
  currency: string;
  description: string;
  photo?: string;
  facts?: string[];
  amenities?: string[];
  capacity?: string;
  size?: string; // e.g. "24 m²"
  bedType?: string;
  view?: string;
  bookingUrl?: string;
  // Whether this room has a 3D tour stop / exists in the 3D model.
  hasTour: boolean;
}

export interface RoomPrice {
  slug: string;
  price: number;
  currency: string;
}
