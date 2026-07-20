'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import styles from './Hero.module.css';

const HERO_IMAGES = [
  '/hero_wool_1.png',
  '/hero_wool_2.png',
  '/hero_wool_3.png',
  '/hero_wool_4.png'
];

export default function Hero() {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.hero}>
      <AnimatePresence>
        <motion.img
          key={currentIdx}
          src={HERO_IMAGES[currentIdx]}
          alt="Hero background"
          className={styles.bgImage}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        />
      </AnimatePresence>
      <div className={styles.overlay}></div>

      <div className={styles.content}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          className={styles.subtitle}
        >
          Explore The New Collection
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          className={styles.title}
        >
          Built for Every<br />Winter Journey.
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.8 }}
          className={styles.actions}
        >
          <a href="/shop/men" className={styles.btnPrimary}>
            Shop Men <ArrowRight size={16} />
          </a>
          <a href="/shop/women" className={styles.btnSecondary}>
            Shop Women <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>

      <div className={styles.sliderControls}>
        {HERO_IMAGES.map((_, idx) => (
          <button
            key={idx}
            className={`${styles.dot} ${idx === currentIdx ? styles.dotActive : ''}`}
            onClick={() => setCurrentIdx(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className={styles.scrollText}>Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} strokeWidth={1.5} />
        </motion.div>
      </motion.div>
    </section>
  );
}
