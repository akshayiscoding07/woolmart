'use client';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import styles from './Testimonials.module.css';

const reviews = [
  {
    id: 1,
    name: 'Sarah M.',
    role: 'Alpinist',
    content: 'The Merino Alpine Jacket completely changed my winter expeditions. Incredible warmth without the weight.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 2,
    name: 'David L.',
    role: 'Outdoor Photographer',
    content: 'I need gear that performs in sub-zero temperatures. Woolmart never disappoints. Premium quality through and through.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 3,
    name: 'Elena G.',
    role: 'Ski Instructor',
    content: 'Sustainable, incredibly stylish, and functionally perfect. The best winter apparel I have ever owned.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  }
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Field Tested</h2>
      <div className={styles.grid}>
        {reviews.map((review, i) => (
          <motion.div 
            key={review.id}
            className={styles.card}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            <div className={styles.stars}>
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" strokeWidth={0} />)}
            </div>
            <p className={styles.content}>"{review.content}"</p>
            <div className={styles.author}>
              <img src={review.image} alt={review.name} className={styles.avatar} />
              <div>
                <h4 className={styles.name}>{review.name}</h4>
                <span className={styles.role}>{review.role}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
