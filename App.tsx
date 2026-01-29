import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { 
  SlideOpening, 
  SlideProblem, 
  SlideShift, 
  SlideProduct, 
  SlideProof, 
  SlideClosing,
  SLIDE_METADATA
} from './components/Slides';
import Controls from './components/Controls';

const SLIDES = [
  SlideOpening,
  SlideProblem,
  SlideShift,
  SlideProduct,
  SlideProof,
  SlideClosing
];

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<'stand' | 'reading'>('stand');
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1 < SLIDES.length ? prev + 1 : prev));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 >= 0 ? prev - 1 : prev));
  }, []);

  useEffect(() => {
    if (viewMode !== 'reading') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'Escape') {
        setViewMode('stand');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, nextSlide, prevSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };
  const handleTouchEnd = () => {
    if (viewMode !== 'reading') return;
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) nextSlide();
    else if (distance < -50) prevSlide();
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const CurrentSlideComponent = SLIDES[currentIndex];
  const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div 
      className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <AnimatePresence mode="wait">
        {viewMode === 'stand' ? (
          /* --- THE ARCHIVE STAND --- */
          <motion.div 
            key="newsstand"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full overflow-y-auto overflow-x-hidden p-8 md:p-24 flex flex-col items-center custom-scrollbar"
          >
            <div className="max-w-6xl mx-auto w-full">
              <header className="mb-20 text-center space-y-4">
                <motion.div 
                  initial={{ opacity: 0, letterSpacing: '0.5em' }}
                  animate={{ opacity: 1, letterSpacing: '0.2em' }}
                  className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest"
                >
                  Est. 2024 • Private Collection
                </motion.div>
                <h1 className="text-5xl md:text-8xl font-black text-white mb-2 tracking-tighter italic">
                  The <span className="text-neutral-500 font-light not-italic">Lumina</span> Archive
                </h1>
                <div className="w-16 h-px bg-neutral-700 mx-auto mt-8"></div>
              </header>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-24 gap-x-12 pb-32">
                {SLIDE_METADATA.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    layoutId={`paper-container-${idx}`}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setViewMode('reading');
                    }}
                    className="group relative cursor-pointer"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1, duration: 0.8 }}
                  >
                    {/* Floating Paper Preview */}
                    <motion.div 
                      whileHover={{ 
                        y: -20, 
                        scale: 1.03,
                        boxShadow: "0 60px 100px -20px rgba(0,0,0,0.8), 0 20px 40px -10px rgba(0,0,0,0.6)"
                      }}
                      transition={{ type: "spring", stiffness: 200, damping: 25 }}
                      className="newspaper-stack paper-texture w-full aspect-[3/4.2] border border-neutral-300 p-8 flex flex-col justify-between relative overflow-hidden shadow-[0_15px_35px_rgba(0,0,0,0.4)]"
                    >
                      {/* Paper Top Branding */}
                      <div className="border-b-2 border-neutral-900 pb-4 mb-6">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-mono text-[9px] uppercase tracking-tighter text-neutral-400">{item.date}</span>
                          <div className="flex gap-1">
                             {[...Array(3)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-neutral-900 rounded-full" />)}
                          </div>
                        </div>
                        <h2 className="font-serif font-black text-3xl leading-[0.85] text-neutral-900 uppercase italic">
                          {item.category.split(' ')[0]}<br/>
                          <span className="not-italic font-light opacity-60 text-xl">{item.category.split(' ')[1] || ''}</span>
                        </h2>
                      </div>

                      {/* Headline Area */}
                      <div className="flex-grow space-y-4">
                        <h3 className="font-serif font-bold text-2xl leading-tight text-neutral-900 group-hover:text-neutral-700 transition-colors">
                          {item.headline}
                        </h3>
                        <div className="h-px w-full bg-neutral-200"></div>
                        <p className="font-serif text-sm leading-relaxed text-neutral-600 line-clamp-5 text-justify italic">
                          {item.excerpt}
                        </p>
                      </div>

                      {/* Fold Line Effect */}
                      <div className="absolute top-1/2 left-0 w-full h-[2px] bg-black/5 pointer-events-none shadow-[0_1px_2px_rgba(0,0,0,0.05)]"></div>

                      {/* Footer */}
                      <div className="border-t border-neutral-200 pt-4 flex justify-between items-center">
                        <span className="font-mono text-[9px] text-neutral-400 tracking-widest">VOLUME {idx + 1}</span>
                        <motion.div 
                          className="w-10 h-10 border border-neutral-900 flex items-center justify-center group-hover:bg-neutral-900 group-hover:text-white transition-all"
                        >
                          <span className="text-xl">→</span>
                        </motion.div>
                      </div>

                      {/* Realism Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-black/10 pointer-events-none" />
                    </motion.div>
                    
                    {/* Shelf Shadow */}
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[80%] h-4 bg-black/60 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          /* --- THE READER VIEW --- */
          <motion.div 
            key="reader"
            className="absolute inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/95 backdrop-blur-md overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* The Physical Newspaper Sheet */}
            <motion.div 
              layoutId={`paper-container-${currentIndex}`}
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-full md:w-[94vw] md:h-[94vh] paper-texture shadow-[0_50px_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col max-w-screen-2xl mx-auto md:border md:border-white/10"
            >
              {/* Header / Masthead */}
              <header className="px-6 md:px-16 pt-10 pb-6 border-b-4 border-double border-neutral-900 z-20 bg-transparent flex-shrink-0">
                <div className="flex justify-between items-end border-b border-neutral-900 pb-3 mb-2">
                   <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-neutral-500">LUMINA ARCHIVE • ISSUE {currentIndex + 1}</span>
                   <span className="font-mono text-[10px] md:text-xs uppercase tracking-widest text-neutral-500 text-right">{currentDate}</span>
                </div>
                <div className="flex justify-between items-center">
                   <div className="uppercase font-black tracking-tighter text-4xl md:text-6xl font-serif italic text-neutral-900">The Chronicle</div>
                   <div className="hidden md:flex flex-col items-end">
                      <span className="text-[10px] font-mono border border-neutral-900 px-3 py-1 uppercase font-bold">Limited Edition</span>
                      <span className="text-[9px] font-mono mt-1 text-neutral-400">PAGE {currentIndex + 1} OF {SLIDES.length}</span>
                   </div>
                </div>
              </header>

              {/* Content Area */}
              <div className="relative flex-grow w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <CurrentSlideComponent key={currentIndex} />
                </AnimatePresence>
              </div>

              {/* Controls */}
              <Controls 
                totalSlides={SLIDES.length} 
                currentIndex={currentIndex} 
                onNext={nextSlide} 
                onPrev={prevSlide}
                onClose={() => setViewMode('stand')}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;