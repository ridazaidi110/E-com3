import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&q=80"
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6">
          Discover Your
          <span className="block bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
            Next Great Read
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 mb-8">
          Explore our curated collection of books from fiction to study guides
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/books">
            <button className="px-8 py-4 bg-black text-white font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors">
              Browse Books
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
