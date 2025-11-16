import { motion } from 'framer-motion';

const AnimatedButton = ({
  children,
  onClick,
  variant = 'primary',
  className = '',
  disabled = false,
}) => {
  const baseClasses = 'px-8 py-4 font-semibold text-sm uppercase tracking-wider transition-all duration-300';
  
  const variants = {
    primary: 'bg-black dark:bg-white text-white dark:text-black hover:bg-gold-600 dark:hover:bg-gold-400 hover:text-white dark:hover:text-black',
    secondary: 'bg-transparent border-2 border-black dark:border-white text-black dark:text-white hover:bg-black dark:hover:bg-white hover:text-white dark:hover:text-black',
    gold: 'bg-gold-600 dark:bg-gold-400 text-white hover:bg-gold-700 dark:hover:bg-gold-500',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variants[variant]} ${className} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      }`}
    >
      {children}
    </motion.button>
  );
};

export default AnimatedButton;

