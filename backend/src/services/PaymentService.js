const Payment = require('../models/Payment');

class PaymentService {
  static async processPayment(paymentData) {
    // Payment logic with gateway here (call gateway APIs)
    // For demo: record payment as success
    paymentData.status = 'success';
    const payment = await Payment.create(paymentData);
    return payment;
  }

  static async refundPayment(id) {
    // Business logic: update payment status to 'refunded'
    await Payment.updateById(id, { status: 'refunded' });
    return { message: 'Payment refunded.' };
  }
}

module.exports = PaymentService;
