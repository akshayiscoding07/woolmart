'use client';
import { motion } from 'framer-motion';
import styles from './CategoryShowcase.module.css';

const categories = [
  {
    id: 1,
    title: 'Jackets',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1000&auto=format&fit=crop',
    link: '/shop/jackets',
  },
  {
    id: 2,
    title: 'Thermals',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=1000&auto=format&fit=crop',
    link: '/shop/thermals',
  },
  {
    id: 3,
    title: 'Sweaters',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop',
    link: '/shop/sweaters',
  },
  {
    id: 4,
    title: 'Accessories',
    image: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=1000&auto=format&fit=crop',
    link: '/shop/accessories',
  },
];

export default function CategoryShowcase() {
  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Explore Collections</h2>
      <div className={styles.grid}>
        {categories.map((cat, i) => (
          <motion.a
            href={cat.link}
            key={cat.id}
            className={styles.card}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <div className={styles.imageWrapper}>
              <img src={cat.image} alt={cat.title} className={styles.image} />
            </div>
            <div className={styles.cardContent}>
              <h3>{cat.title}</h3>
              <span className={styles.exploreBtn}>Explore</span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
