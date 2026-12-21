import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from './models/Product.js';
import ShippingZone from './models/ShippingZone.js';

import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

const shippingZones = [
  {
    district: 'Kathmandu',
    province: 'Bagmati',
    baseFeeNpr: 100,
    perKgExtraNpr: 15,
    estimatedDays: '1-2 days',
    codAvailable: true
  },
  {
    district: 'Lalitpur',
    province: 'Bagmati',
    baseFeeNpr: 100,
    perKgExtraNpr: 15,
    estimatedDays: '1-2 days',
    codAvailable: true
  },
  {
    district: 'Bhaktapur',
    province: 'Bagmati',
    baseFeeNpr: 120,
    perKgExtraNpr: 15,
    estimatedDays: '1-2 days',
    codAvailable: true
  },
  {
    district: 'Morang',
    province: 'Koshi',
    baseFeeNpr: 120,
    perKgExtraNpr: 20,
    estimatedDays: '1-3 days',
    codAvailable: true
  },
  {
    district: 'Sunsari',
    province: 'Koshi',
    baseFeeNpr: 130,
    perKgExtraNpr: 20,
    estimatedDays: '2-3 days',
    codAvailable: true
  },
  {
    district: 'Kaski',
    province: 'Gandaki',
    baseFeeNpr: 150,
    perKgExtraNpr: 20,
    estimatedDays: '2-4 days',
    codAvailable: true
  },
  {
    district: 'Chitwan',
    province: 'Bagmati',
    baseFeeNpr: 140,
    perKgExtraNpr: 20,
    estimatedDays: '2-3 days',
    codAvailable: true
  },
  {
    district: 'Rupandehi',
    province: 'Lumbini',
    baseFeeNpr: 160,
    perKgExtraNpr: 25,
    estimatedDays: '3-4 days',
    codAvailable: true
  }
];

const products = [
  {
    nameEn: 'Fresh Organic Tomatoes',
    nameNe: 'ताजा अर्ग्यानिक गोलभेडा',
    descriptionEn: 'Farm-fresh local tomatoes harvested daily from hill and Terai farms.',
    descriptionNe: 'पहाड र तराईका खेतबाट दैनिक टिपिएको ताजा स्थानीय गोलभेडा।',
    category: 'fresh_produce',
    images: [],
    sellerType: 'farmer_vendor',
    commissionRate: 12,
    isDailyMarketPrice: true,
    variants: [
      { labelEn: '500 g', labelNe: '५०० ग्राम', weightInKg: 0.5, priceNpr: 55, stockQty: 80 },
      { labelEn: '1 kg', labelNe: '१ केजी', weightInKg: 1, priceNpr: 100, stockQty: 120 },
      { labelEn: '5 kg Crate', labelNe: '५ केजी क्रेट', weightInKg: 5, priceNpr: 470, stockQty: 25 }
    ]
  },
  {
    nameEn: 'Basmati Rice (Aged Terai)',
    nameNe: 'बासमती चामल (पुरानो तराई)',
    descriptionEn: 'Long-grain aromatic aged Basmati rice grown in Eastern Terai.',
    descriptionNe: 'पूर्वी तराईमा उत्पादित लामो दाना र बास्नादार पुरानो बासमती चामल।',
    category: 'grains',
    images: [],
    sellerType: 'behnga_direct',
    commissionRate: 15,
    isDailyMarketPrice: false,
    variants: [
      { labelEn: '1 kg', labelNe: '१ केजी', weightInKg: 1, priceNpr: 185, stockQty: 90 },
      { labelEn: '5 kg Bag', labelNe: '५ केजी बोरा', weightInKg: 5, priceNpr: 890, stockQty: 40 },
      { labelEn: '25 kg Sack', labelNe: '२५ केजी बोरा', weightInKg: 25, priceNpr: 4250, stockQty: 15 }
    ]
  },
  {
    nameEn: 'Hybrid Mustard Seeds (Tori)',
    nameNe: 'हाइब्रिड तोरीको बीउ',
    descriptionEn: 'High-yield oilseed mustard seeds suitable for Terai and inner valley climates.',
    descriptionNe: 'तराई र भित्री मधेसको हावापानीका लागि उपयुक्त उच्च उत्पादन दिने तोरीको बीउ।',
    category: 'seeds',
    images: [],
    sellerType: 'behnga_direct',
    commissionRate: 15,
    isDailyMarketPrice: false,
    variants: [
      { labelEn: '250 g Pack', labelNe: '२५० ग्राम प्याक', weightInKg: 0.25, priceNpr: 160, stockQty: 100 },
      { labelEn: '1 kg Pack', labelNe: '१ केजी प्याक', weightInKg: 1, priceNpr: 580, stockQty: 45 }
    ]
  },
  {
    nameEn: 'Vermicompost Organic Fertilizer',
    nameNe: 'गड्यौला मल (अर्ग्यानिक)',
    descriptionEn: 'Nutrient-rich organic vermicompost that improves soil health and water retention.',
    descriptionNe: 'माटोको उर्वरता र चिस्यान कायम राख्ने पोषणयुक्त गड्यौला मल।',
    category: 'fertilizers_inputs',
    images: [],
    sellerType: 'behnga_direct',
    commissionRate: 15,
    isDailyMarketPrice: false,
    variants: [
      { labelEn: '2 kg Bag', labelNe: '२ केजी झोला', weightInKg: 2, priceNpr: 120, stockQty: 60 },
      { labelEn: '10 kg Bag', labelNe: '१० केजी बोरा', weightInKg: 10, priceNpr: 520, stockQty: 30 },
      { labelEn: '25 kg Sack', labelNe: '२५ केजी बोरा', weightInKg: 25, priceNpr: 1150, stockQty: 20 }
    ]
  },
  {
    nameEn: 'Manual Knapsack Sprayer (16L)',
    nameNe: 'ह्यान्ड स्प्रेयर मेसिन (१६ लिटर)',
    descriptionEn: 'Durable 16-liter agricultural sprayer with adjustable brass nozzle.',
    descriptionNe: 'एडजस्टेबल पित्तल नोजल सहितको टिकाउ १६ लिटर कृषि स्प्रेयर मेसिन।',
    category: 'tools_equipment',
    images: [],
    sellerType: 'behnga_direct',
    commissionRate: 15,
    isDailyMarketPrice: false,
    variants: [
      { labelEn: '1 Unit (16L)', labelNe: '१ थान (१६ लिटर)', weightInKg: 4.5, priceNpr: 2850, stockQty: 18 }
    ]
  },
  {
    nameEn: 'Red Potatoes (Hill Variety)',
    nameNe: 'रातो आलु (पहाडी)',
    descriptionEn: 'Fresh red-skinned hill potatoes with rich flavor and long shelf life.',
    descriptionNe: 'स्वादिष्ट र लामो समय टिक्ने ताजा पहाडी रातो आलु।',
    category: 'fresh_produce',
    images: [],
    sellerType: 'farmer_vendor',
    commissionRate: 10,
    isDailyMarketPrice: true,
    variants: [
      { labelEn: '1 kg', labelNe: '१ केजी', weightInKg: 1, priceNpr: 70, stockQty: 150 },
      { labelEn: '5 kg', labelNe: '५ केजी', weightInKg: 5, priceNpr: 330, stockQty: 40 }
    ]
  }
];

async function seed() {
  if (!MONGO_URI) {
    throw new Error('Missing MONGO_URI / MONGODB_URI in server/.env');
  }

  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB Atlas');

  await ShippingZone.deleteMany({});
  await ShippingZone.insertMany(shippingZones);
  console.log(`Seeded ${shippingZones.length} shipping zones`);

  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log(`Seeded ${products.length} products`);

  await mongoose.disconnect();
  console.log('Done! Disconnected cleanly.');
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});