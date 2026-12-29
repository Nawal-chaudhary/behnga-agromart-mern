import Order from '../models/Order.js';
import Product from '../models/Product.js';
import ShippingZone from '../models/ShippingZone.js';

export const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress, paymentMethod } = req.body;

    const zone = await ShippingZone.findOne({ district: shippingAddress.district });
    const shippingFeeNpr = zone ? zone.baseFeeNpr : 150;

    let itemsTotalNpr = 0;
    const processedItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      const variant = product.variants.id(item.variantId);
      const subtotalNpr = variant.priceNpr * item.quantity;
      itemsTotalNpr += subtotalNpr;

      const isFarmerVendor = product.sellerType === 'farmer_vendor';
      const commission = isFarmerVendor ? Math.round(subtotalNpr * 0.15) : 0;
      const farmerNet = isFarmerVendor ? subtotalNpr - commission : 0;

      processedItems.push({
        product: product._id,
        variantId: variant._id,
        nameEn: product.nameEn,
        unitLabel: variant.labelEn,
        quantity: item.quantity,
        unitPriceNpr: variant.priceNpr,
        subtotalNpr,
        sellerType: product.sellerType,
        vendorId: product.vendorId,
        behngaCommissionNpr: commission,
        farmerNetEarningNpr: farmerNet,
        payoutStatus: isFarmerVendor ? 'pending' : 'not_applicable'
      });
    }

    const order = await Order.create({
      orderNumber: `BA-${Date.now()}`,
      customer: req.user._id,
      items: processedItems,
      shippingAddress,
      itemsTotalNpr,
      shippingFeeNpr,
      grandTotalNpr: itemsTotalNpr + shippingFeeNpr,
      paymentMethod
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id }).sort({
      createdAt: -1
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};