'use client';
import { motion } from 'framer-motion';
import styles from './About.module.css';

export default function About() {
  return (
    <div className={styles.container}>
      <div className={styles.hero}>
        <img 
          src="https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=2000&auto=format&fit=crop" 
          alt="Woolmart Heritage" 
          className={styles.heroImage} 
        />
        <div className={styles.heroOverlay}></div>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Our Heritage
        </motion.h1>
      </div>

      <div className={styles.content}>
        <motion.div 
          className={styles.block}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Born in the Mountains</h2>
          <p>Founded in 1998 in the heart of the Alps, Woolmart was born out of a necessity for winter clothing that could withstand the harshest blizzards while maintaining an uncompromising standard of elegance. We believed that functional outdoor wear didn't have to look purely utilitarian.</p>
        </motion.div>

        <motion.div 
          className={styles.block}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Sustainable Wool</h2>
          <p>We source 100% of our Merino wool from ethical, non-mulesed farms in New Zealand. Our commitment to sustainability isn't just a marketing slogan—it's woven into every fiber of our garments. We ensure fair wages for farmers and respect for the natural environment.</p>
        </motion.div>
      </div>
    </div>
  );
}
