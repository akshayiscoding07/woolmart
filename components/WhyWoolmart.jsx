'use client';
import { motion } from 'framer-motion';
import { ShieldCheck, Feather, Leaf, Snowflake } from 'lucide-react';
import styles from './WhyWoolmart.module.css';

const features = [
  {
    icon: <Feather size={32} strokeWidth={1.5} />,
    title: 'Lightweight Comfort',
    description: 'Advanced weaving techniques provide maximum warmth without the bulk.'
  },
  {
    icon: <Snowflake size={32} strokeWidth={1.5} />,
    title: 'Built for Extreme Cold',
    description: 'Tested in the harshest environments to ensure you stay warm.'
  },
  {
    icon: <ShieldCheck size={32} strokeWidth={1.5} />,
    title: 'Premium Merino Wool',
    description: 'Ethically sourced, ultra-soft merino wool that breathes naturally.'
  },
  {
    icon: <Leaf size={32} strokeWidth={1.5} />,
    title: 'Sustainable Materials',
    description: 'Committed to a zero-carbon footprint and regenerative agriculture.'
  }
];

export default function WhyWoolmart() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div 
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles.title}>The Woolmart Standard</h2>
          <p className={styles.subtitle}>Uncompromising quality for those who demand the best.</p>
        </motion.div>
        
        <div className={styles.grid}>
          {features.map((feature, i) => (
            <motion.div 
              key={i} 
              className={styles.feature}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className={styles.iconWrapper}>{feature.icon}</div>
              <h3 className={styles.featureTitle}>{feature.title}</h3>
              <p className={styles.featureDesc}>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
