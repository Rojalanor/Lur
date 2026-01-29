import React from 'react';
import { motion } from 'framer-motion';

interface SlideContainerProps {
  children: React.ReactNode;
  className?: string;
}

const SlideContainer: React.FC<SlideContainerProps> = ({ children, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ 
        duration: 0.7, 
        ease: [0.25, 1, 0.5, 1] 
      }}
      className={`absolute inset-0 w-full h-full flex flex-col px-6 md:px-16 pt-24 pb-12 max-w-5xl mx-auto ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default SlideContainer;