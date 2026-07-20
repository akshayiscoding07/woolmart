'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import styles from './Collections.module.css';

const collections = [
  {
    id: 'alpine',
    title: 'The Alpine Series',
    description: 'Engineered for extreme cold. Our heaviest gauge wool and weather-resistant outers designed for mountaineering.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop'
  },
  {
    id: 'urban',
    title: 'Urban Explorer',
    description: 'Sleek, minimalist pieces that transition seamlessly from the trails to the city streets.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1600&auto=format&fit=crop'
  }
];

export default function Collections() {
  return (
    <div className={styles.container}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={styles.header}
      >
        <h1 className={styles.title}>Collections</h1>
        <p className={styles.subtitle}>Curated selections for every environment.</p>
      </motion.div>

      <div className={styles.list}>
        {collections.map((col, i) => (
          <motion.div 
            key={col.id}
            className={styles.collection}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: i * 0.2 }}
          >
            <div className={styles.imageWrapper}>
              <img src={col.image} alt={col.title} className={styles.image} />
              <div className={styles.overlay}></div>
            </div>
            <div className={styles.content}>
              <h2>{col.title}</h2>
              <p>{col.description}</p>
              <Link href={`/shop?collection=${col.id}`} className={styles.btn}>
                Explore Collection <ArrowRight size={18} />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
