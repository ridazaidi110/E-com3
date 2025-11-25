import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();

  const handlePlaceOrder = () => {
    // In a real app, this would process the payment
    alert('Order placed successfully! (This is a demo)');
    clearCart();
  };

  return (
    <div className="min-h-screen pt-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-12 text-gray-900">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-soft p-8 mb-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">
                Order Summary
              </h2>

              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-6 pb-6 border-b border-gray-200 last:border-0"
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
                      <h3 className="text-lg font-semibold mb-1 text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 mb-1">
                        by {item.author}
                      </p>
                      <p className="text-gray-600">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <p className="text-lg font-bold text-gold-600">
                      ₹{(item.price * item.quantity).toFixed(0)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg text-gray-600">Subtotal</span>
                  <span className="text-lg font-semibold text-gray-900">
                    ₹{getCartTotal().toFixed(0)}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg text-gray-600">Shipping</span>
                  <span className="text-lg font-semibold text-gray-900">Free</span>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <span className="text-2xl font-bold text-gray-900">Total</span>
                  <span className="text-2xl font-bold text-gold-600">
                    ₹{getCartTotal().toFixed(0)}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Form (Dummy) */}
            <div className="bg-white rounded-lg shadow-soft p-8">
              <h2 className="text-2xl font-bold mb-6 text-gray-900">
                Payment Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    Card Number
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 text-gray-900"
                    disabled
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 text-gray-900"
                      disabled
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-700">
                      CVV
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gold-500 text-gray-900"
                      disabled
                    />
                  </div>
                </div>
                <p className="text-sm text-gray-500 italic">
                  This is a demo checkout page. No payment processing will occur.
                </p>
              </div>
            </div>
          </div>

          {/* Place Order Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-soft p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-4 text-gray-900">
                Complete Order
              </h2>
              <p className="text-sm text-gray-600 mb-6">
                Review your order and click the button below to complete your purchase.
              </p>
              <button
                onClick={handlePlaceOrder}
                className="w-full px-6 py-4 bg-black text-white font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
