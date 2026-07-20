'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Header.module.css';

export default function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.logo}>
          <Link href="/">WOOLMART</Link>
        </div>
        <nav className={styles.nav}>
          <Link href="/shop/men">Men</Link>
          <Link href="/shop/women">Women</Link>
          <Link href="/collections">Collections</Link>
          <Link href="/about">About</Link>
        </nav>
        <div className={styles.actions}>
          <button aria-label="Search" className={styles.iconBtn} onClick={() => setIsSearchOpen(true)}>
            <Search size={20} />
          </button>
          <button aria-label="Cart" className={styles.iconBtn} onClick={() => setIsCartOpen(true)}>
            <ShoppingBag size={20} />
          </button>
          <button aria-label="Menu" className={styles.menuBtn} onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className={styles.mobileMenu}
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
          >
            <div className={styles.mobileMenuHeader}>
              <div className={styles.logo}>WOOLMART</div>
              <button onClick={() => setIsMobileMenuOpen(false)} className={styles.iconBtn}>
                <X size={24} />
              </button>
            </div>
            <nav className={styles.mobileNav}>
              <Link href="/shop/men" onClick={() => setIsMobileMenuOpen(false)}>Men</Link>
              <Link href="/shop/women" onClick={() => setIsMobileMenuOpen(false)}>Women</Link>
              <Link href="/collections" onClick={() => setIsMobileMenuOpen(false)}>Collections</Link>
              <Link href="/about" onClick={() => setIsMobileMenuOpen(false)}>About</Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            className={styles.searchOverlay}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className={styles.searchContainer}>
              <Search size={24} className={styles.searchIconInput} />
              <input type="text" placeholder="Search for products..." autoFocus className={styles.searchInput} />
              <button className={styles.closeBtn} onClick={() => setIsSearchOpen(false)}>
                <X size={24} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              className={styles.cartBackdrop}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
            />
            <motion.div 
              className={styles.cartDrawer}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
            >
              <div className={styles.cartHeader}>
                <h2>Your Cart</h2>
                <button onClick={() => setIsCartOpen(false)}><X size={24} /></button>
              </div>
              <div className={styles.cartBody}>
                <p>Your cart is empty.</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
