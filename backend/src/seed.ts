// src/seed.ts
// Run with: npx ts-node src/seed.ts
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db';
import { Product } from './models/Product';

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Over-ear headphones with active noise cancellation and 30-hour battery life.',
    price: 89.99,
    image: 'https://via.placeholder.com/400x400?text=Headphones',
    category: 'electronics',
  },
  {
    name: 'Smartphone Stand',
    description: 'Adjustable aluminum stand compatible with most phones and tablets.',
    price: 19.99,
    image: 'https://via.placeholder.com/400x400?text=Phone+Stand',
    category: 'electronics',
  },
  {
    name: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with hot-swappable switches.',
    price: 74.5,
    image: 'https://via.placeholder.com/400x400?text=Keyboard',
    category: 'electronics',
  },
  {
    name: "Men's Cotton T-Shirt",
    description: 'Soft, breathable 100% cotton t-shirt available in multiple colors.',
    price: 14.99,
    image: 'https://via.placeholder.com/400x400?text=T-Shirt',
    category: 'clothing',
  },
  {
    name: "Women's Denim Jacket",
    description: 'Classic fit denim jacket with button closures and chest pockets.',
    price: 49.99,
    image: 'https://via.placeholder.com/400x400?text=Denim+Jacket',
    category: 'clothing',
  },
  {
    name: 'Running Sneakers',
    description: 'Lightweight running shoes with breathable mesh upper and cushioned sole.',
    price: 59.99,
    image: 'https://via.placeholder.com/400x400?text=Sneakers',
    category: 'clothing',
  },
  {
    name: 'Ceramic Coffee Mug Set',
    description: 'Set of 4 ceramic mugs, dishwasher and microwave safe.',
    price: 24.99,
    image: 'https://via.placeholder.com/400x400?text=Mug+Set',
    category: 'home',
  },
  {
    name: 'Memory Foam Pillow',
    description: 'Ergonomic memory foam pillow for neck and back support.',
    price: 34.99,
    image: 'https://via.placeholder.com/400x400?text=Pillow',
    category: 'home',
  },
  {
    name: 'Scented Soy Candle',
    description: 'Hand-poured soy candle with a relaxing lavender scent, 40-hour burn time.',
    price: 16.5,
    image: 'https://via.placeholder.com/400x400?text=Candle',
    category: 'home',
  },
  {
    name: 'The Silent Ocean (Novel)',
    description: 'A gripping mystery novel set on a remote island.',
    price: 12.99,
    image: 'https://via.placeholder.com/400x400?text=Novel',
    category: 'books',
  },
  {
    name: 'Cooking Basics Cookbook',
    description: 'A beginner-friendly cookbook with 100 easy recipes.',
    price: 22.0,
    image: 'https://via.placeholder.com/400x400?text=Cookbook',
    category: 'books',
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip 6mm thick yoga mat with carrying strap.',
    price: 27.99,
    image: 'https://via.placeholder.com/400x400?text=Yoga+Mat',
    category: 'sports',
  },
  {
    name: 'Adjustable Dumbbell Set',
    description: 'Pair of adjustable dumbbells, 5-25 lbs each, space-saving design.',
    price: 129.99,
    image: 'https://via.placeholder.com/400x400?text=Dumbbells',
    category: 'sports',
  },
  {
    name: 'Insulated Water Bottle',
    description: 'Stainless steel water bottle, keeps drinks cold for 24 hours.',
    price: 18.99,
    image: 'https://via.placeholder.com/400x400?text=Water+Bottle',
    category: 'sports',
  },
];

async function seed(): Promise<void> {
  try {
    await connectDB();

    await Product.deleteMany({});
    console.log('Existing products deleted.');

    await Product.insertMany(sampleProducts);
    console.log(`Inserted ${sampleProducts.length} sample products.`);

    await mongoose.disconnect();
    console.log('Seeding complete. Disconnected from MongoDB.');
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();