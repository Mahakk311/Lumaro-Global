import { init } from "@instantdb/react";

// Instant DB configuration
// Replace with your actual Instant DB app ID from https://instant.dev
// To get started: npx instant-cli init
const APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID || "";

// Initialize Instant DB
// When APP_ID is empty, Instant DB will work in a no-op mode (useful for development)
const db = init({
  appId: APP_ID,
});

// For components, use: const { db, useQuery } = useInstant()
// To use Instant DB, import: import { useInstant } from "@instantdb/react"
// The useInstant hook is provided by the InstantDBProvider (setup in layout.tsx if needed)

// Schema definitions for corporate gifting
// Use this as a reference when setting up your Instant DB schema in the dashboard
export const schema = {
  inquiries: {
    id: { type: "id" },
    name: { type: "string" },
    email: { type: "string" },
    company: { type: "string" },
    phone: { type: "string" },
    message: { type: "string" },
    createdAt: { type: "number" },
    status: { type: "string" }, // "new", "contacted", "resolved"
  },
  orders: {
    id: { type: "id" },
    companyId: { type: "id", required: false },
    occasion: { type: "string" },
    deliveryDate: { type: "number" },
    items: { type: "json" },
    status: { type: "string" }, // "pending", "processing", "shipped", "delivered"
    createdAt: { type: "number" },
  },
  catalog: {
    id: { type: "id" },
    name: { type: "string" },
    description: { type: "string" },
    category: { type: "string" }, // "appreciation", "milestone", "joining", "seasonal"
    price: { type: "number" },
    imageUrl: { type: "string" },
    available: { type: "boolean" },
  },
};

export default db;
