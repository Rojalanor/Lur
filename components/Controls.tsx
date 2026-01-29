import React from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface ControlsProps {
  totalSlides: number;
  currentIndex: number;
  onNext: () => void;
  onPrev: () => void;
  onClose: () => void;
}

const Controls: React.FC<ControlsProps> = ({ totalSlides, currentIndex, onClose }) => {
  return (
    <>
      {/* Close Button (Back to Stand) */}
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 z-50 p-2 bg-neutral-900 text-white rounded-full hover:bg-neutral-700 transition-colors shadow-lg"
        title="Return to Newsstand"
      >
        <X size={20} />
      </button>

      <div className="fixed bottom-0 left-0 right-0 p-6 md:p-12 flex flex-col items-center justify-end z-40 pointer-events-none">
        
        {/* Pagination "Page Numbers" */}
        <div className="flex items-end gap-1 mb-2">
           <span className="font-mono text-sm text-neutral-900 font-bold">PAGE {currentIndex + 1}</span>
           <span className="font-mono text-xs text-neutral-500 mb-0.5"> OF {totalSlides}</span>
        </div>

        {/* Progress Bar (Ink Line) */}
        <div className="flex gap-1">
          {Array.from({ length: totalSlides }).map((_, idx) => (
            <div 
              key={idx}
              className="h-1 w-8 md:w-12 bg-neutral-300"
            >
              {idx === currentIndex && (
                <motion.div 
                  layoutId="progress"
                  className="h-full w-full bg-neutral-900"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
              {idx < currentIndex && (
                 <div className="h-full w-full bg-neutral-400" />
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Controls;