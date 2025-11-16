import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import AnimatedButton from '../components/AnimatedButton';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();

  const handlePlaceOrder = () => {
    // In a real app, this would process the payment
    alert('Order placed successfully! (This is a demo)');
    clearCart();
  };

  return (
    <div className="min-h-screen pt-20 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-12 text-gray-900 dark:text-white"
        >
          Checkout
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-900 rounded-lg shadow-soft p-8 mb-8"
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Order Summary
              </h2>

              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-6 pb-6 border-b border-gray-200 dark:border-gray-800 last:border-0"
                  >
                    <img
                      src={item.images[0]}
                      alt={item.title}
                      className="w-24 h-32 object-cover rounded-lg"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/200x300/cccccc/666666?text=Book';
                      }}
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-1 text-gray-900 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-1">
                        by {item.author}
                      </p>
                      <p className="text-gray-600 dark:text-gray-400">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <p className="text-lg font-bold text-gold-600 dark:text-gold-400">
                      ₹{(item.price * item.quantity).toFixed(0)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg text-gray-600 dark:text-gray-400">Subtotal</span>
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    ₹{getCartTotal().toFixed(0)}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg text-gray-600 dark:text-gray-400">Shipping</span>
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">Free</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-800">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">Total</span>
                  <span className="text-2xl font-bold text-gold-600 dark:text-gold-400">
                    ₹{getCartTotal().toFixed(0)}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Payment Form (Dummy) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-lg shadow-soft p-8"
            >
              <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                Payment Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                    Card Number
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 dark:focus:ring-gold-400 text-gray-900 dark:text-white"
                    disabled
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 dark:focus:ring-gold-400 text-gray-900 dark:text-white"
                      disabled
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">
                      CVV
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 dark:focus:ring-gold-400 text-gray-900 dark:text-white"
                      disabled
                    />
                  </div>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-500 italic">
                  This is a demo checkout page. No payment processing will occur.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Place Order Section */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-gray-900 rounded-lg shadow-soft p-6 sticky top-24"
            >
              <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                Complete Order
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                Review your order and click the button below to complete your purchase.
              </p>
              <AnimatedButton
                onClick={handlePlaceOrder}
                variant="primary"
                className="w-full"
              >
                Place Order
              </AnimatedButton>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
