import crypto from 'crypto';
import axios from 'axios';
import Order from '../models/Order.js';

export const initiateEsewaPayment = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    const totalAmount = order.grandTotalNpr.toString();
    const transactionUuid = `${order.orderNumber}-${Date.now()}`;
    const productCode = process.env.ESEWA_MERCHANT_CODE;

    const message = `total_amount=${totalAmount},transaction_uuid=${transactionUuid},product_code=${productCode}`;
    const signature = crypto
      .createHmac('sha256', process.env.ESEWA_SECRET_KEY)
      .update(message)
      .digest('base64');

    res.json({
      gatewayUrl: process.env.ESEWA_GATEWAY_URL,
      formData: {
        amount: order.itemsTotalNpr.toString(),
        tax_amount: '0',
        total_amount: totalAmount,
        transaction_uuid: transactionUuid,
        product_code: productCode,
        product_service_charge: '0',
        product_delivery_charge: order.shippingFeeNpr.toString(),
        success_url: `${process.env.CLIENT_URL}/payment/esewa/success`,
        failure_url: `${process.env.CLIENT_URL}/payment/esewa/failure`,
        signed_field_names: 'total_amount,transaction_uuid,product_code',
        signature
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const verifyEsewaPayment = async (req, res) => {
  try {
    const { data } = req.body;
    const decoded = JSON.parse(Buffer.from(data, 'base64').toString('utf-8'));
    const orderNumber = decoded.transaction_uuid.split('-').slice(0, 2).join('-');

    if (decoded.status === 'COMPLETE') {
      const order = await Order.findOneAndUpdate(
        { orderNumber },
        { paymentStatus: 'paid', transactionRefId: decoded.transaction_code, orderStatus: 'confirmed' },
        { new: true }
      );
      return res.json({ success: true, order });
    }
    res.status(400).json({ success: false, message: 'Payment not completed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const initiateKhaltiPayment = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId).populate('customer', 'name email phone');
    if (!order) return res.status(404).json({ message: 'Order not found' });

    const response = await axios.post(
      process.env.KHALTI_GATEWAY_URL,
      {
        return_url: `${process.env.CLIENT_URL}/payment/khalti/callback`,
        website_url: process.env.CLIENT_URL,
        amount: order.grandTotalNpr * 100,
        purchase_order_id: order.orderNumber,
        purchase_order_name: `Behnga Order ${order.orderNumber}`,
        customer_info: {
          name: order.shippingAddress.fullName,
          email: order.customer?.email || 'customer@behnga.com',
          phone: order.shippingAddress.phone
        }
      },
      { headers: { Authorization: `Key ${process.env.KHALTI_SECRET_KEY}` } }
    );

    res.json(response.data);
  } catch (err) {
    res.status(500).json({ message: err.response?.data || err.message });
  }
};