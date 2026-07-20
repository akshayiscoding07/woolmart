'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, ChevronDown } from 'lucide-react';
import styles from './Shop.module.css';
import Link from 'next/link';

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
  },
  {
    id: 5,
    name: 'Glacier Down Parka',
    price: '$550',
    image: 'https://images.unsplash.com/photo-1485809052957-5113b0ff51af?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 6,
    name: 'Merino Base Layer Pants',
    price: '$110',
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=800&auto=format&fit=crop',
  }
];

export default function Shop() {
  const [showFilters, setShowFilters] = useState(true);
  const [showSort, setShowSort] = useState(false);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>All Products</h1>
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

        {/* Product Grid */}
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
