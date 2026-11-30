import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    id: 1,
    name: "Studio Wireless Headphones",
    category: "Technology",
    price: 2499,
    oldPrice: 3499,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    ],
    badge: "BEST SELLER",
    description:
      "Experience immersive sound with Studio Wireless Headphones. Designed for everyday comfort, clear audio and seamless wireless listening.",
    features: [
      "Wireless Bluetooth connectivity",
      "Comfortable over-ear design",
      "High-quality stereo sound",
      "Built for everyday listening",
    ],
    stock: 25,
  },
  {
    id: 2,
    name: "Everyday Street Sneakers",
    category: "Fashion",
    price: 1999,
    oldPrice: 2999,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"],
    badge: "TRENDING",
    description:
      "Upgrade your everyday style with versatile street sneakers. A contemporary design that combines casual fashion and everyday comfort.",
    features: [
      "Contemporary streetwear design",
      "Comfortable everyday fit",
      "Durable outsole",
      "Versatile styling",
    ],
    stock: 18,
  },
  {
    id: 3,
    name: "Minimalist Smart Watch",
    category: "Accessories",
    price: 2999,
    oldPrice: 4499,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    images: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    ],
    badge: "POPULAR",
    description:
      "A minimalist smartwatch designed to complement your everyday lifestyle with a clean appearance and modern wristwear aesthetics.",
    features: [
      "Minimalist watch design",
      "Modern digital display",
      "Lightweight construction",
      "Everyday styling",
    ],
    stock: 30,
  },
  {
    id: 4,
    name: "Contemporary Table Lamp",
    category: "Home & Living",
    price: 1299,
    oldPrice: 1899,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
    ],
    badge: "NEW ARRIVAL",
    description:
      "Bring warmth and character to your interiors with a contemporary table lamp. An elegant addition to bedrooms, workspaces and living areas.",
    features: [
      "Contemporary design",
      "Suitable for indoor spaces",
      "Elegant decorative appearance",
      "Ideal for bedside and desk use",
    ],
    stock: 14,
  },
  {
    id: 5,
    name: "Premium Digital Camera",
    category: "Technology",
    price: 18999,
    oldPrice: 22999,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700",
    images: [
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700",
    ],
    badge: "FEATURED",
    description:
      "Capture memorable moments with this premium digital camera. Designed for photography enthusiasts who appreciate a dedicated camera experience.",
    features: [
      "Dedicated digital camera design",
      "Portable camera body",
      "Suitable for everyday photography",
      "Designed for photography enthusiasts",
    ],
    stock: 8,
  },
  {
    id: 6,
    name: "Modern Lounge Chair",
    category: "Home & Living",
    price: 6499,
    oldPrice: 7999,
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=700",
    images: [
      "https://images.unsplash.com/photo-1503602642458-232111445657?w=700",
    ],
    badge: "EDITOR PICK",
    description:
      "Create a relaxing space with a modern lounge chair. Its contemporary silhouette makes it a stylish addition to modern interiors.",
    features: [
      "Modern furniture design",
      "Comfort-focused seating",
      "Contemporary appearance",
      "Suitable for living spaces",
    ],
    stock: 12,
  },
  {
    id: 7,
    name: "Classic Leather Backpack",
    category: "Accessories",
    price: 1799,
    oldPrice: 2499,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
    images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700"],
    badge: "POPULAR",
    description:
      "Carry your everyday essentials in style with a classic backpack. A versatile accessory for daily routines, casual outings and travel.",
    features: [
      "Classic backpack silhouette",
      "Everyday storage design",
      "Versatile styling",
      "Suitable for daily use",
    ],
    stock: 22,
  },
  {
    id: 8,
    name: "Modern Running Shoes",
    category: "Fashion",
    price: 2299,
    oldPrice: 3299,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"],
    badge: "TRENDING",
    description:
      "Designed for an active lifestyle, these modern running shoes offer a sporty appearance suitable for everyday casual wear and movement.",
    features: [
      "Sporty contemporary design",
      "Everyday comfort",
      "Lightweight appearance",
      "Versatile casual styling",
    ],
    stock: 16,
  },
];

const seedProducts = async () => {
  try {
    await connectDB();

    // Replace existing seed products with the current data.
    await Product.deleteMany({});

    await Product.insertMany(products);

    console.log("Successfully inserted 8 Vijayora products!");

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedProducts();
