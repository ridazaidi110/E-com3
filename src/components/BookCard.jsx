import { Link } from 'react-router-dom';

const BookCard = ({ book }) => {
  return (
    <div className="group cursor-pointer">
      <Link to={`/book/${book.id}`}>
        <div className="bg-white rounded-lg overflow-hidden shadow-soft hover:shadow-luxury transition-shadow duration-300">
          {/* Book Cover Image */}
          <div className="relative overflow-hidden aspect-[2/3] bg-gray-100">
            <img
              src={book.images[0]}
              alt={book.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x600/cccccc/666666?text=Book+Cover';
              }}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          </div>

          {/* Book Info */}
          <div className="p-4 md:p-6">
            <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-900 group-hover:text-gold-600 transition-colors line-clamp-2 min-h-[3.5rem]">
              {book.title}
            </h3>
            <p className="text-gray-600 text-xs md:text-sm mb-2 font-medium">
              by {book.author}
            </p>
            <p className="text-gray-600 text-xs md:text-sm mb-4 line-clamp-2">
              {book.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-xl md:text-2xl font-bold text-gold-600">
                ₹{book.price.toFixed(0)}
              </span>
              <div className="text-gold-600">
                <svg
                  className="w-5 h-5 md:w-6 md:h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default BookCard;

