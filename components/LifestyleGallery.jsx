'use client';
import { motion } from 'framer-motion';
import styles from './LifestyleGallery.module.css';

export default function LifestyleGallery() {
  return (
    <section className={styles.section}>
      <motion.div 
        className={styles.header}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className={styles.title}>The Winter Collection</h2>
        <a href="/shop" className={styles.link}>Explore Lookbook</a>
      </motion.div>
      
      <div className={styles.gallery}>
        <div className={`${styles.item} ${styles.itemLarge}`}>
          <img src="https://images.unsplash.com/photo-1551524559-8af4e6624178?q=80&w=1400&auto=format&fit=crop" alt="Lifestyle 1" className={styles.image} />
        </div>
        <div className={styles.item}>
          <img src="https://images.unsplash.com/photo-1521748248888-2cb2a014a51e?q=80&w=800&auto=format&fit=crop" alt="Lifestyle 2" className={styles.image} />
        </div>
        <div className={styles.item}>
          <img src="https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?q=80&w=800&auto=format&fit=crop" alt="Lifestyle 3" className={styles.image} />
        </div>
      </div>
    </section>
  );
}
