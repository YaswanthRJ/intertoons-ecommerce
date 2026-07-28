import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db';
import { Product } from './models/Product';

const PRODUCT_IMAGE =
  'https://res.cloudinary.com/dr9lh95nh/image/upload/v1785248681/product_i7m3kt.png';

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Over-ear headphones with active noise cancellation and 30-hour battery life.',
    price: 89.99,
    image: PRODUCT_IMAGE,
    category: 'electronics',
  },
  {
    name: 'Smartphone Stand',
    description: 'Adjustable aluminum stand compatible with most phones and tablets.',
    price: 19.99,
    image: PRODUCT_IMAGE,
    category: 'electronics',
  },
  {
    name: 'Mechanical Keyboard',
    description: 'RGB backlit mechanical keyboard with hot-swappable switches.',
    price: 74.5,
    image: PRODUCT_IMAGE,
    category: 'electronics',
  },
  {
    name: "Men's Cotton T-Shirt",
    description: 'Soft, breathable 100% cotton t-shirt available in multiple colors.',
    price: 14.99,
    image: PRODUCT_IMAGE,
    category: 'clothing',
  },
  {
    name: "Women's Denim Jacket",
    description: 'Classic fit denim jacket with button closures and chest pockets.',
    price: 49.99,
    image: PRODUCT_IMAGE,
    category: 'clothing',
  },
  {
    name: 'Running Sneakers',
    description: 'Lightweight running shoes with breathable mesh upper and cushioned sole.',
    price: 59.99,
    image: PRODUCT_IMAGE,
    category: 'clothing',
  },
  {
    name: 'Ceramic Coffee Mug Set',
    description: 'Set of 4 ceramic mugs, dishwasher and microwave safe.',
    price: 24.99,
    image: PRODUCT_IMAGE,
    category: 'home',
  },
  {
    name: 'Memory Foam Pillow',
    description: 'Ergonomic memory foam pillow for neck and back support.',
    price: 34.99,
    image: PRODUCT_IMAGE,
    category: 'home',
  },
  {
    name: 'Scented Soy Candle',
    description: 'Hand-poured soy candle with a relaxing lavender scent, 40-hour burn time.',
    price: 16.5,
    image: PRODUCT_IMAGE,
    category: 'home',
  },
  {
    name: 'The Silent Ocean (Novel)',
    description: 'A gripping mystery novel set on a remote island.',
    price: 12.99,
    image: PRODUCT_IMAGE,
    category: 'books',
  },
  {
    name: 'Cooking Basics Cookbook',
    description: 'A beginner-friendly cookbook with 100 easy recipes.',
    price: 22.0,
    image: PRODUCT_IMAGE,
    category: 'books',
  },
  {
    name: 'Yoga Mat',
    description: 'Non-slip 6mm thick yoga mat with carrying strap.',
    price: 27.99,
    image: PRODUCT_IMAGE,
    category: 'sports',
  },
  {
    name: 'Adjustable Dumbbell Set',
    description: 'Pair of adjustable dumbbells, 5-25 lbs each, space-saving design.',
    price: 129.99,
    image: PRODUCT_IMAGE,
    category: 'sports',
  },
  {
    name: 'Insulated Water Bottle',
    description: 'Stainless steel water bottle, keeps drinks cold for 24 hours.',
    price: 18.99,
    image: PRODUCT_IMAGE,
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