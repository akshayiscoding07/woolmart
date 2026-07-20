'use client';
import { motion } from 'framer-motion';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import styles from './BestSellers.module.css';

const products = [
  {
    id: 1,
    name: 'Merino Alpine Jacket',
    price: '$345',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop',
    tag: 'Bestseller',
  },
  {
    id: 2,
    name: 'Expedition Thermal Top',
    price: '$120',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Summit Wool Sweater',
    price: '$210',
    image: 'https://images.unsplash.com/photo-1574201635302-388dd92a4c3f?q=80&w=800&auto=format&fit=crop',
    tag: 'New',
  },
  {
    id: 4,
    name: 'Arctic Beanie',
    price: '$45',
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=800&auto=format&fit=crop',
  }
];

export default function BestSellers() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>Trending Now</h2>
        <a href="/shop" className={styles.viewAll}>
          View All <ArrowRight size={16} />
        </a>
      </div>
      
      <div className={styles.carousel}>
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            className={styles.productCard}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className={styles.imageContainer}>
              {product.tag && <span className={styles.tag}>{product.tag}</span>}
              <img src={product.image} alt={product.name} className={styles.image} />
              <div className={styles.quickAdd}>
                <button className={styles.quickAddBtn}>
                  <ShoppingBag size={18} /> Quick Add
                </button>
              </div>
            </div>
            <div className={styles.info}>
              <h3 className={styles.name}>{product.name}</h3>
              <span className={styles.price}>{product.price}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
