import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import booksData from '../data/books.json';
import { useCart } from '../context/CartContext';
import BookCard from '../components/BookCard';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [book, setBook] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const foundBook = booksData.find((b) => b.id === parseInt(id));
    if (foundBook) {
      setBook(foundBook);
    }
  }, [id]);

  if (!book) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <p className="text-xl text-gray-600">Book not found</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(book, quantity);
    navigate('/cart');
  };

  // Get similar books (same category, excluding current book)
  const similarBooks = booksData
    .filter((b) => b.category === book.category && b.id !== book.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen pt-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center text-gray-600 hover:text-gold-600 transition-colors"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Books
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Book Cover Gallery */}
          <div>
            {/* Main Image */}
            <div className="relative aspect-[2/3] mb-6 overflow-hidden rounded-lg bg-gray-100">
              <img
                src={book.images[selectedImageIndex]}
                alt={book.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/400x600/cccccc/666666?text=Book+Cover';
                }}
              />
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-4">
              {book.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative aspect-[2/3] overflow-hidden rounded-lg border-2 transition-colors ${
                    selectedImageIndex === index
                      ? 'border-gold-600'
                      : 'border-transparent hover:border-gray-300'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${book.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/200x300/cccccc/666666?text=Cover';
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Book Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              {book.title}
            </h1>
            <p className="text-2xl text-gray-600 mb-6 font-medium">
              by {book.author}
            </p>
            <p className="text-3xl font-bold text-gold-600 mb-6">
              ₹{book.price.toFixed(0)}
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              {book.description}
            </p>

            {/* Category */}
            <div className="mb-8">
              <span className="inline-block px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
                {book.category}
              </span>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <label className="block text-sm font-medium mb-2 text-gray-700">
                Quantity
              </label>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 12H4"
                    />
                  </svg>
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center border border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full px-6 py-4 bg-black text-white font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors"
            >
              Add to Cart
            </button>
          </div>
        </div>

        {/* Similar Books Section */}
        {similarBooks.length > 0 && (
          <section className="mt-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-8 text-gray-900">
              Similar Books
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {similarBooks.map((similarBook) => (
                <BookCard key={similarBook.id} book={similarBook} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default BookDetails;
