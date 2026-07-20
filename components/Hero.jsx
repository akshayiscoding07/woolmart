'use client';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <video
        autoPlay
        muted
        loop
        playsInline
        className={styles.video}
        poster="https://images.unsplash.com/photo-1551524164-687a55dd1126?q=80&w=2000&auto=format&fit=crop"
      >
        <source src="https://player.vimeo.com/external/498835843.sd.mp4?s=d03e5c9b60b7eb81f5c310fb13c9fb60d7fb473d&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
      </video>

      <div className={styles.content}>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className={styles.title}
        >
          Built for Every<br />Winter Journey.
        </motion.h1>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
          className={styles.actions}
        >
          <a href="/shop/men" className={styles.btnPrimary}>Shop Men</a>
          <a href="/shop/women" className={styles.btnSecondary}>Shop Women</a>
        </motion.div>
      </div>
    </section>
  );
}
