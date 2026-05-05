import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const images = [
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80", // Graduation
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80", // Classroom
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800&q=80", // Students
  "https://images.unsplash.com/photo-1427504494785-319ce8372ac0?w=800&q=80"  // College
];

export default function GalleryPage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
        <h2 className="font-serif text-3xl font-bold text-slate-900 mb-2">Our Gallery</h2>
        <p className="text-slate-600 mb-8">Glimpses of our life at PSS Trust.</p>
        
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-900">
          <AnimatePresence mode="popLayout">
            <motion.img
              key={currentIndex}
              src={images[currentIndex]}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 w-full h-full object-cover"
              alt="Gallery"
            />
          </AnimatePresence>
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
            {images.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-colors ${idx === currentIndex ? 'bg-white' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
