const mongoose = require('mongoose');
require('dotenv').config();

const watchProducts = [
  {
    name: 'Classic Analog Silver',
    brand: 'Timex',
    price: 2999,
    originalPrice: 4999,
    description: 'Elegant classic analog watch with silver case and genuine leather strap. Perfect for formal occasions.',
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'],
    category: 'Analog',
    gender: 'Men',
    movement: 'Quartz',
    caseMaterial: 'Stainless Steel',
    strapMaterial: 'Leather',
    waterResistance: '30m',
    dialColor: 'White',
    featured: true,
    rating: 4.5,
    numReviews: 128
  },
   {
    name: 'MTRT1F5033E',
    brand: 'Aston Martin',
    price: 45999,
    originalPrice: 52999,
    description: 'Aml Thrill Men Automatic Grey Dial Analog Silicone Watch MTRT1F5033E',
    images: ['https://justintime.in/cdn/shop/files/MTRT1F503.jpg?v=1765889861&width=1200'],
    category: 'Analog',
    gender: 'Men',
    movement: 'Quartz',
    caseMaterial: 'Stainless Steel',
    strapMaterial: 'Leather',
    waterResistance: '30m',
    dialColor: 'White',
    featured: true,
    rating: 4.5,
    numReviews: 128
  },
  {
    name: 'Premium Chronograph Black',
    brand: 'Rolex',
    price: 4999,
    originalPrice: 7999,
    description: 'Stylish chronograph watch with black dial and silicone strap. Ideal for active lifestyle.',
    images: ['https://4.imimg.com/data4/XY/VE/MY-26510561/f-1000x1000.jpg'],
    category: 'Chronograph',
    gender: 'Men',
    movement: 'Quartz',
    caseMaterial: 'Stainless Steel',
    strapMaterial: 'Silicone',
    waterResistance: '50m',
    dialColor: 'Black',
    featured: true,
    rating: 4.3,
    numReviews: 256
  },
   {
    name: 'Premium Chronograph Black',
    brand: 'ALBA',
    price: 10999,
    originalPrice: 14999,
    description: 'Men Quartz Silver Dial Chronograph Steel Watch AT3K14X1',
    images: ['https://justintime.in/cdn/shop/files/AT3K14X1.jpg?v=1768467878&width=1200'],
    category: 'Chronograph',
    gender: 'Men',
    movement: 'Quartz',
    caseMaterial: 'Stainless Steel',
    strapMaterial: 'Silicone',
    waterResistance: '50m',
    dialColor: 'Black',
    featured: true,
    rating: 4.3,
    numReviews: 256
  },
  {
    name: 'Diamond Elegance Rose Gold',
    brand: 'Sonata',
    price: 8999,
    originalPrice: 12999,
    description: 'Beautiful rose gold plated watch with diamond accents. Perfect for women who love elegance.',
    images: ['https://au.danielwellington.com/cdn/shop/products/629ab5a4d39ff5bb0946661f99ce8cde6b3e8f47_533ae8f5-877d-4af1-abe2-da52657ee398.png?v=1676582833'],
    category: 'Analog',
    gender: 'Women',
    movement: 'Quartz',
    caseMaterial: 'Rose Gold Plated',
    strapMaterial: 'Leather',
    waterResistance: '30m',
    dialColor: 'Rose Gold',
    featured: true,
    rating: 4.7,
    numReviews: 89
  },
    {
    name: 'Diamond Elegance Rose Gold',
    brand: 'Guess',
    price: 8999,
    originalPrice: 12999,
    description: 'Luna Women Quartz Green Dial Analog Stainless Steel Watch GW0308L5',
    images: ['https://justintime.in/cdn/shop/files/GW0308L5_1.jpg?v=1766227788&width=1200'],
    category: 'Analog',
    gender: 'Women',
    movement: 'Quartz',
    caseMaterial: 'Rose Gold Plated',
    strapMaterial: 'Leather',
    waterResistance: '30m',
    dialColor: 'Rose Gold',
    featured: true,
    rating: 4.7,
    numReviews: 89
  },
    {
    name: 'Diamond Elegance Rose Gold',
    brand: 'Fossil',
    price: 8999,
    originalPrice: 12999,
    description: 'Fb-01 Women Quartz White Dial Analog Ceramic Watch CE1107',
    images: ['https://justintime.in/cdn/shop/products/CE1107.jpg?v=1682326321&width=1200'],
    category: 'Analog',
    gender: 'Women',
    movement: 'Quartz',
    caseMaterial: 'Rose Gold Plated',
    strapMaterial: 'Leather',
    waterResistance: '30m',
    dialColor: 'Rose Gold',
    featured: true,
    rating: 4.7,
    numReviews: 89
  },
  {
    name: 'Sport Pro Diver Blue',
    brand: 'Casio',
    price: 7499,
    originalPrice: 9999,
    description: 'Professional diver watch with 200m water resistance. Features luminous hands and markers.',
    images: ['https://cdn2.jomashop.com/media/catalog/product/i/n/invicta-pro-diver-blue-dial-mens-watch-32509.jpg'],
    category: 'Diver',
    gender: 'Men',
    movement: 'Quartz',
    caseMaterial: 'Stainless Steel',
    strapMaterial: 'Stainless Steel',
    waterResistance: '200m',
    dialColor: 'Blue',
    featured: true,
    rating: 4.6,
    numReviews: 312
  },
  {
    name: 'Minimalist White Square',
    brand: 'Daniel Wellington',
    price: 12999,
    originalPrice: 15999,
    description: 'Scandinavian minimalist design with white dial and interchangeable NATO strap.',
    images: ['https://images.unsplash.com/photo-1434056886845-dbd39c1cc727?w=500'],
    category: 'Analog',
    gender: 'Men',
    movement: 'Quartz',
    caseMaterial: 'Stainless Steel',
    strapMaterial: 'NATO',
    waterResistance: '30m',
    dialColor: 'White',
    featured: true,
    rating: 4.8,
    numReviews: 445
  },
  {
    name: 'Automatic Skeleton Black',
    brand: 'Seiko',
    price: 24999,
    originalPrice: 32999,
    description: 'Premium automatic watch with skeleton dial showing the movement. Crafted in Japan.',
    images: ['https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=500'],
    category: 'Automatic',
    gender: 'Men',
    movement: 'Automatic',
    caseMaterial: 'Stainless Steel',
    strapMaterial: 'Leather',
    waterResistance: '50m',
    dialColor: 'Black',
    featured: true,
    rating: 4.9,
    numReviews: 178
  },
  {
    name: 'Solar Powered Eco-Drive',
    brand: 'Citizen',
    price: 18999,
    originalPrice: 24999,
    description: 'Eco-friendly solar powered watch with blue dial. Never needs battery change.',
    images: ['https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=500'],
    category: 'Analog',
    gender: 'Men',
    movement: 'Solar',
    caseMaterial: 'Stainless Steel',
    strapMaterial: 'Stainless Steel',
    waterResistance: '100m',
    dialColor: 'Blue',
    featured: false,
    rating: 4.7,
    numReviews: 234
  },
  {
    name: 'Vintage Gold Collection',
    brand: 'Titan',
    price: 15999,
    originalPrice: 21999,
    description: 'Classic vintage design with gold tone case. Timeless elegance for special occasions.',
    images: ['https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=500'],
    category: 'Analog',
    gender: 'Women',
    movement: 'Quartz',
    caseMaterial: 'Gold Plated',
    strapMaterial: 'Leather',
    waterResistance: '30m',
    dialColor: 'Gold',
    featured: true,
    rating: 4.4,
    numReviews: 156
  },
   {
    name: 'Mustang Colab',
    brand: 'Boult',
    price: 34999,
    originalPrice: 42999,
    description: 'Advanced smartwatch with health monitoring, GPS, and cellular connectivity.',
    images: ['https://m.media-amazon.com/images/I/51jTYi1RgsL._AC_.jpg'],
    category: 'Digital',
    gender: 'Unisex',
    movement: 'Digital',
    caseMaterial: 'Aluminum',
    strapMaterial: 'Silicone',
    waterResistance: '50m',
    dialColor: 'Gold',
    featured: true,
    rating: 4.8,
    numReviews: 567
  },
  {
    name: 'Luxury Gold Daytona',
    brand: 'Rolex',
    price: 19999,
    originalPrice: 25999,
    description: 'Classic vintage design with gold tone case. Timeless elegance for special occasions.',
    images: ['https://enigwatch.com/cdn/shop/articles/Rolex_Daytona_Green_John_Mayer_116508_1-982778.jpg'],
    category: 'Analog',
    gender: 'Men',
    movement: 'Quartz',
    caseMaterial: 'Gold Plated',
    strapMaterial: 'Leather',
    waterResistance: '30m',
    dialColor: 'Gold',
    featured: true,
    rating: 4.9,
    numReviews: 196
  },
  {
    name: 'Smart Watch Pro',
    brand: 'Apple',
    price: 34999,
    originalPrice: 42999,
    description: 'Advanced smartwatch with health monitoring, GPS, and cellular connectivity.',
    images: ['https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=500'],
    category: 'Digital',
    gender: 'Unisex',
    movement: 'Digital',
    caseMaterial: 'Aluminum',
    strapMaterial: 'Silicone',
    waterResistance: '50m',
    dialColor: 'Black',
    featured: true,
    rating: 4.8,
    numReviews: 567
  },
   {
    name: 'Smart Watch Pro',
    brand: 'Britime',
    price: 35999,
    originalPrice: 49995,
    description: 'Aventus Men Automatic Black Dial Analog Silicone Watch 101-P10406',
    images: ['https://justintime.in/cdn/shop/files/101-P10406.jpg?v=1768376745&width=1200'],
    category: 'Digital',
    gender: 'Men',
    movement: 'Digital',
    caseMaterial: 'Aluminum',
    strapMaterial: 'Silicone',
    waterResistance: '50m',
    dialColor: 'Black',
    featured: true,
    rating: 4.8,
    numReviews: 567
  }
];

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  description: { type: String, required: true },
  images: [{ type: String }],
  category: { type: String, required: true },
  gender: { type: String, default: 'Unisex' },
  movement: { type: String, default: 'Quartz' },
  caseMaterial: { type: String },
  strapMaterial: { type: String },
  waterResistance: { type: String },
  dialColor: { type: String },
  inStock: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  rating: { type: Number, default: 0 },
  numReviews: { type: Number, default: 0 }
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb+srv://solairajcr7_db_user:kabish7@cluster0.b0oat3i.mongodb.net/?appName=Cluster0');
    console.log('✅ Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('🗑️ Cleared existing products');

    // Insert new products
    await Product.insertMany(watchProducts);
    console.log('✅ Seed data inserted successfully!');
    console.log(`📦 Inserted ${watchProducts.length} products`);

    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
