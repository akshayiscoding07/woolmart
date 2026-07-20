'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronDown, ChevronUp, Plus, Minus, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import styles from './Product.module.css';

// Using a mock product for the PDP
const product = {
  name: 'Merino Alpine Jacket',
  price: '$345',
  rating: 4.8,
  reviews: 124,
  description: 'Engineered for the harshest alpine environments, this jacket combines our proprietary Merino wool blend with a weather-resistant shell. It offers unparalleled warmth-to-weight ratio, ensuring you stay comfortable whether you are summiting a peak or navigating the city in winter.',
  images: [
    'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1520116468816-95b69f847357?q=80&w=1200&auto=format&fit=crop'
  ],
  colors: ['#111111', '#556b2f', '#8c2c2c'],
  sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  details: [
    {
      title: 'Fabric Details',
      content: 'Outer: 100% Recycled Nylon with DWR finish. Inner: 80% Merino Wool, 20% Polyester blend for durability.'
    },
    {
      title: 'Temperature Rating',
      content: 'Comfortable down to -15°C (5°F) with moderate activity.'
    },
    {
      title: 'Care Instructions',
      content: 'Machine wash cold on gentle cycle. Lay flat to dry. Do not bleach.'
    }
  ]
};

export default function ProductDetails() {
  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [openDetail, setOpenDetail] = useState(0);

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        
        {/* Gallery */}
        <div className={styles.gallery}>
          <div className={styles.thumbnails}>
            {product.images.map((img, i) => (
              <button 
                key={i} 
                className={`${styles.thumbnail} ${activeImage === i ? styles.thumbnailActive : ''}`}
                onClick={() => setActiveImage(i)}
              >
                <img src={img} alt={`Thumbnail ${i}`} />
              </button>
            ))}
          </div>
          <div className={styles.mainImage}>
            <AnimatePresence mode="wait">
              <motion.img 
                key={activeImage}
                src={product.images[activeImage]} 
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>
          </div>
        </div>

        {/* Product Info */}
        <div className={styles.info}>
          <div className={styles.header}>
            <h1 className={styles.name}>{product.name}</h1>
            <div className={styles.price}>{product.price}</div>
            <div className={styles.reviews}>
              <div className={styles.stars}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} strokeWidth={i < Math.floor(product.rating) ? 0 : 1.5} />
                ))}
              </div>
              <span>{product.rating} ({product.reviews} reviews)</span>
            </div>
          </div>

          <p className={styles.description}>{product.description}</p>

          <div className={styles.options}>
            {/* Colors */}
            <div className={styles.optionGroup}>
              <span className={styles.optionLabel}>Color</span>
              <div className={styles.colors}>
                {product.colors.map((color, i) => (
                  <button 
                    key={i}
                    className={`${styles.colorBtn} ${selectedColor === i ? styles.colorActive : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => setSelectedColor(i)}
                  />
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className={styles.optionGroup}>
              <div className={styles.sizeHeader}>
                <span className={styles.optionLabel}>Size: <strong>{selectedSize}</strong></span>
                <button className={styles.sizeGuideBtn}>Size Guide</button>
              </div>
              <div className={styles.sizes}>
                {product.sizes.map((size) => (
                  <button 
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeActive : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className={styles.optionGroup}>
              <span className={styles.optionLabel}>Quantity</span>
              <div className={styles.quantity}>
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={16} /></button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}><Plus size={16} /></button>
              </div>
            </div>
          </div>

          {/* Add to Cart */}
          <div className={styles.actions}>
            <button className={styles.addToCart}>Add to Cart - {product.price}</button>
          </div>

          {/* Trust Badges */}
          <div className={styles.trustBadges}>
            <div className={styles.badge}><Truck size={20} /> Free Shipping</div>
            <div className={styles.badge}><RotateCcw size={20} /> 30-Day Returns</div>
            <div className={styles.badge}><ShieldCheck size={20} /> Lifetime Warranty</div>
          </div>

          {/* Accordion Details */}
          <div className={styles.accordion}>
            {product.details.map((detail, i) => (
              <div key={i} className={styles.accordionItem}>
                <button 
                  className={styles.accordionHeader}
                  onClick={() => setOpenDetail(openDetail === i ? -1 : i)}
                >
                  {detail.title}
                  {openDetail === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
                <AnimatePresence>
                  {openDetail === i && (
                    <motion.div 
                      className={styles.accordionContent}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className={styles.accordionInner}>
                        {detail.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
