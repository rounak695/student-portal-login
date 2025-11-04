import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ImageCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const images = ['/1.png', '/2.png', '/3.png', '/4.png']

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 4500) // 4.5 seconds - professional, comfortable timing

    return () => clearInterval(interval)
  }, [images.length])

  return (
    <div className="relative w-full aspect-[9/16] max-h-[45vh] overflow-hidden shadow-xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }} // Slower, gentler fade
          className="absolute inset-0"
        >
          <img
            src={images[currentIndex]}
            alt={`Advertisement ${currentIndex + 1}`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Professional Gradient Overlay - De-emphasizes speech bubble areas */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/25"></div>
          {/* Additional overlay to de-emphasize upper text areas */}
          <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-black/15 to-transparent"></div>
        </motion.div>
      </AnimatePresence>

      {/* Professional Indicator Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-white w-8 shadow-md'
                : 'bg-white/60 w-1.5 hover:bg-white/80'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

export default ImageCarousel

