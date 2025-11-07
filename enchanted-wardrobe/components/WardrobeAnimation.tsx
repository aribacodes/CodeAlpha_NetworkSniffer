'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface WardrobeAnimationProps {
  onComplete: () => void;
}

export default function WardrobeAnimation({ onComplete }: WardrobeAnimationProps) {
  const [showSparkles, setShowSparkles] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSparkles(true);
    }, 1000);

    const completeTimer = setTimeout(() => {
      onComplete();
    }, 4000);

    return () => {
      clearTimeout(timer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-[#fef8f5] via-[#ffe5d9] to-[#e6d5f5]">
      {/* Sparkles */}
      {showSparkles && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-[#d4af37] rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}

      {/* Wardrobe Container */}
      <div className="relative w-[600px] h-[700px] max-w-[90vw] max-h-[80vh]">
        {/* Wardrobe Frame */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#8b6f47] to-[#5a4a42] rounded-lg shadow-2xl">
          {/* Ornate Top */}
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-gradient-to-b from-[#d4af37] to-[#8b6f47] rounded-t-full border-4 border-[#d4af37]" />
          
          {/* Decorative Carvings */}
          <div className="absolute top-4 left-4 right-4 h-12 border-2 border-[#d4af37] rounded opacity-50" />
          <div className="absolute bottom-4 left-4 right-4 h-12 border-2 border-[#d4af37] rounded opacity-50" />
        </div>

        {/* Left Door */}
        <motion.div
          className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-[#a0826d] to-[#6b5444] rounded-l-lg border-r-2 border-[#5a4a42] shadow-xl origin-left"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: -120 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Door Panel Details */}
          <div className="absolute inset-4 border-4 border-[#d4af37] rounded-lg opacity-40" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-48 border-2 border-[#d4af37] rounded opacity-30" />
          
          {/* Door Handle */}
          <div className="absolute top-1/2 right-8 -translate-y-1/2 w-6 h-6 bg-[#d4af37] rounded-full shadow-lg" />
        </motion.div>

        {/* Right Door */}
        <motion.div
          className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#a0826d] to-[#6b5444] rounded-r-lg border-l-2 border-[#5a4a42] shadow-xl origin-right"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: 120 }}
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Door Panel Details */}
          <div className="absolute inset-4 border-4 border-[#d4af37] rounded-lg opacity-40" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-48 border-2 border-[#d4af37] rounded opacity-30" />
          
          {/* Door Handle */}
          <div className="absolute top-1/2 left-8 -translate-y-1/2 w-6 h-6 bg-[#d4af37] rounded-full shadow-lg" />
        </motion.div>

        {/* Magical Glow Inside */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-[#ffc9d4] via-[#e6d5f5] to-transparent rounded-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 1.5, delay: 1.5 }}
        />
      </div>

      {/* Welcome Text */}
      <motion.div
        className="absolute bottom-20 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2 }}
      >
        <h1 className="text-5xl font-[family-name:var(--font-dancing)] text-[#5a4a42] mb-2">
          Welcome to
        </h1>
        <h2 className="text-6xl font-[family-name:var(--font-dancing)] text-[#d4af37]">
          Enchanted Wardrobe
        </h2>
      </motion.div>
    </div>
  );
}
