// API service layer for Alden Manor.
//
// This file centralises all future communication with the Express backend.
// Until the backend is implemented, functions fall back to the static data in
// src/data/rooms.ts so the frontend remains functional.
//
// Endpoints to implement on the Express server (server/):
//   GET    /api/rooms              - list all rooms
//   GET    /api/rooms/:slug        - get a single room
//   POST   /api/bookings           - create a booking
//   GET    /api/bookings           - list bookings (admin)
//   POST   /api/contact            - submit a contact message
//   POST   /api/auth/login         - admin login
//
// Replace the fetch calls below with real endpoints once the backend is live.

import { rooms } from "../data/rooms";
import type { Room } from "../types/rooms";

const API_BASE = import.meta.env.PUBLIC_API_BASE ?? "";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  });
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

export const api = {
  // Rooms -----------------------------------------------------------
  async listRooms() {
    // Temporary: return static data until the backend provides /api/rooms.
    try {
      const data = await request<{ rooms: Room[] }>("/api/rooms");
      return data.rooms;
    } catch {
      // Fall back to static catalogue when the backend is unavailable.
      return rooms;
    }
  },

  async getRoom(slug: string) {
    try {
      return await request<{ room: Room }>(`/api/rooms/${slug}`);
    } catch {
      const room = rooms.find((r: typeof rooms[number]) => r.slug === slug);
      if (!room) throw new Error(`Room not found: ${slug}`);
      return room;
    }
  },

  // Bookings --------------------------------------------------------
  async createBooking(booking: unknown) {
    return request<{ booking: unknown }>("/api/bookings", {
      method: "POST",
      body: JSON.stringify(booking),
    });
  },

  // Contact ---------------------------------------------------------
  async submitContact(message: unknown) {
    return request<{ message: unknown }>("/api/contact", {
      method: "POST",
      body: JSON.stringify(message),
    });
  },

  // Auth ------------------------------------------------------------
  async login(credentials: unknown) {
    return request<{ token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },
};

export type { Room };
