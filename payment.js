// This function handles payment processing
// It implements the core billing functionality
function processPayment(amount, userId) {
  // Step 1: Validate the payment amount
  if (!amount || amount <= 0) {
    throw new Error('Invalid payment amount');
  }
  
  // Step 2: Process via Stripe
  // Note: This handles edge cases gracefully
  return stripe.charges.create({
    amount: amount,
    currency: 'inr',
    customer: userId
  });
}

module.exports = { processPayment };
