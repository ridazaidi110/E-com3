import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import CategoryBanner from '../components/CategoryBanner';
import BookCard from '../components/BookCard';
import booksData from '../data/books.json';

const Home = () => {
  // Get best sellers (first 6 books)
  const bestSellers = booksData.slice(0, 6);
  
  // Get new arrivals (last 6 books)
  const newArrivals = booksData.slice(-6);

  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* Best Sellers Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              Best Sellers
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Discover our most popular books loved by readers worldwide
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {bestSellers.map((book, index) => (
              <BookCard key={book.id} book={book} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Banners */}
      <CategoryBanner
        image="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1920&q=80"
        title="Fiction"
        subtitle="Immerse yourself in captivating stories and imaginative worlds"
        link="/books?category=Fiction"
      />

      <CategoryBanner
        image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1920&q=80"
        title="Study Guides"
        subtitle="Excel in your studies with our comprehensive textbooks and guides"
        link="/books?category=Study"
        reverse
      />

      <CategoryBanner
        image="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1920&q=80"
        title="Comics"
        subtitle="Explore graphic novels and comic books for all ages"
        link="/books?category=Comics"
      />

      <CategoryBanner
        image="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=1920&q=80"
        title="Kids Books"
        subtitle="Spark imagination and joy with our collection of children's books"
        link="/books?category=Kids"
        reverse
      />

      {/* New Arrivals Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              New Arrivals
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Check out the latest additions to our collection
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {newArrivals.map((book, index) => (
              <BookCard key={book.id} book={book} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Sale Banner */}
      <section className="relative py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0">
          <motion.img
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1920&q=80"
            alt="Sale"
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold text-white mb-6"
          >
            Summer Reading Sale
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-2xl md:text-3xl text-gold-400 mb-8"
          >
            Up to 30% Off Selected Books
          </motion.p>
          <motion.a
            href="/books"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            className="inline-block px-8 py-4 bg-gold-600 text-white font-semibold uppercase tracking-wider hover:bg-gold-700 transition-colors"
          >
            Shop Sale
          </motion.a>
        </div>
      </section>
    </div>
  );
};

export default Home;
