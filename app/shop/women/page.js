'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import styles from '../Shop.module.css';
import Link from 'next/link';

const products = [
  {
    id: 7,
    name: 'Merino Wool Trench',
    price: '$450',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
    tag: 'New',
  },
  {
    id: 8,
    name: 'Alpaca Blend Sweater',
    price: '$280',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 9,
    name: 'Cashmere Beanie',
    price: '$85',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=800&auto=format&fit=crop',
    tag: 'Bestseller',
  },
  {
    id: 10,
    name: 'Wool Wrap Coat',
    price: '$520',
    image: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?q=80&w=800&auto=format&fit=crop',
  }
];

export default function WomenShop() {
  const [showFilters, setShowFilters] = useState(true);
  const [showSort, setShowSort] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Women's Collection</h1>
        <div className={styles.filters}>
          <button className={styles.filterBtn} onClick={() => setShowFilters(!showFilters)}>
            <SlidersHorizontal size={18} /> Filters
          </button>
          <div className={styles.sortWrapper}>
            <button className={styles.filterBtn} onClick={() => setShowSort(!showSort)}>
              Sort By <ChevronDown size={18} />
            </button>
            <AnimatePresence>
              {showSort && (
                <motion.div 
                  className={styles.sortDropdown}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <button>Featured</button>
                  <button>Price: Low to High</button>
                  <button>Price: High to Low</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className={styles.layout}>
        <AnimatePresence initial={false}>
          {showFilters && (
            <motion.aside 
              className={styles.sidebar}
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 250, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className={styles.filterSection}>
                <h3>Category</h3>
                <ul>
                  <li><label><input type="checkbox" /> Coats & Jackets</label></li>
                  <li><label><input type="checkbox" /> Sweaters</label></li>
                  <li><label><input type="checkbox" /> Base Layers</label></li>
                  <li><label><input type="checkbox" /> Accessories</label></li>
                </ul>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        <div className={styles.grid}>
          {products.map((product, i) => (
            <Link href={`/shop/${product.id}`} key={product.id}>
              <motion.div
                className={styles.productCard}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <div className={styles.imageContainer}>
                  {product.tag && <span className={styles.tag}>{product.tag}</span>}
                  <img src={product.image} alt={product.name} className={styles.image} />
                </div>
                <div className={styles.info}>
                  <h3 className={styles.name}>{product.name}</h3>
                  <span className={styles.price}>{product.price}</span>
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
