import Product from '../models/Product.js';

export const getProducts = async (req, res) => {
  const { category, search } = req.query;
  const filter = { isActive: true };
  if (category) filter.category = category;
  if (search) {
    filter.$or = [
      { nameEn: { $regex: search, $options: 'i' } },
      { nameNe: { $regex: search, $options: 'i' } }
    ];
  }
  const products = await Product.find(filter).populate('vendorId', 'name farmerProfile.farmName farmerProfile.district');
  res.json(products);
};

export const createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
};

export const bulkUpdateDailyPrices = async (req, res) => {
  const { updates } = req.body;
  const bulkOps = updates.map(({ productId, variantId, newPriceNpr }) => ({
    updateOne: {
      filter: { _id: productId, 'variants._id': variantId },
      update: {
        $set: {
          'variants.$.priceNpr': newPriceNpr,
          lastPriceUpdatedAt: new Date()
        }
      }
    }
  }));
  await Product.bulkWrite(bulkOps);
  res.json({ message: 'Daily market prices updated successfully' });
};