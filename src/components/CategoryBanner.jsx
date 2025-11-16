import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const CategoryBanner = ({ image, title, subtitle, link, reverse = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-0`}
    >
      {/* Image Section */}
      <div className="relative w-full md:w-1/2 h-96 md:h-[500px] overflow-hidden">
        <motion.img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
      </div>

      {/* Content Section */}
      <div className="w-full md:w-1/2 bg-white dark:bg-black flex items-center justify-center p-12 md:p-16">
        <div className="max-w-md text-center md:text-left">
          <motion.h2
            initial={{ opacity: 0, x: reverse ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: reverse ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 dark:text-gray-400 mb-8"
          >
            {subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: reverse ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              to={link}
              className="inline-block px-8 py-4 bg-black dark:bg-white text-white dark:text-black font-semibold uppercase tracking-wider hover:bg-gold-600 dark:hover:bg-gold-400 transition-colors"
            >
              Explore {title}
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default CategoryBanner;
