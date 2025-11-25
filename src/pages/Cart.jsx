import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    clearCart,
  } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen pt-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4 text-gray-900">
            Your Cart is Empty
          </h1>
          <p className="text-gray-600 mb-8">
            Start shopping to add books to your cart
          </p>
          <Link to="/books">
            <button className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">
              Browse Books
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-gray-900">
          Shopping Cart
        </h1>

        <div className="space-y-4 mb-8">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200 rounded-lg p-4 flex gap-4"
            >
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-20 h-28 object-cover rounded"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/200x300/cccccc/666666?text=Book';
                }}
              />
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-1 text-gray-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-2">by {item.author}</p>
                <p className="text-lg font-bold text-blue-600 mb-4">
                  ₹{item.price.toFixed(0)}
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="w-8 text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 border border-gray-300 rounded hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 hover:text-red-700 text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">
                  ₹{(item.price * item.quantity).toFixed(0)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-200 pt-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold text-gray-900">Total:</span>
            <span className="text-2xl font-bold text-blue-600">
              ₹{getCartTotal().toFixed(0)}
            </span>
          </div>
          <div className="flex gap-4">
            <Link to="/checkout" className="flex-1">
              <button className="w-full px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700">
                Checkout
              </button>
            </Link>
            <button
              onClick={clearCart}
              className="px-6 py-3 border border-gray-300 rounded hover:bg-gray-100"
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
