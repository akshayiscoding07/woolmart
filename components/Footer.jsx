'use client';
import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.column}>
          <h3 className={styles.brand}>WOOLMART</h3>
          <p className={styles.description}>
            Built for Every Winter Journey. Premium outdoor fashion for the modern explorer.
          </p>
        </div>
        <div className={styles.column}>
          <h4 className={styles.title}>Shop</h4>
          <Link href="/shop/men">Men's Apparel</Link>
          <Link href="/shop/women">Women's Apparel</Link>
          <Link href="/shop/accessories">Accessories</Link>
          <Link href="/collections">New Arrivals</Link>
        </div>
        <div className={styles.column}>
          <h4 className={styles.title}>Support</h4>
          <Link href="/faq">FAQ</Link>
          <Link href="/shipping">Shipping & Returns</Link>
          <Link href="/care">Care Guide</Link>
          <Link href="/contact">Contact Us</Link>
        </div>
        <div className={styles.column}>
          <h4 className={styles.title}>Newsletter</h4>
          <p className={styles.newsletterText}>Subscribe to receive updates, access to exclusive deals, and more.</p>
          <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Enter your email" className={styles.input} />
            <button type="submit" className={styles.button}>Subscribe</button>
          </form>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; {new Date().getFullYear()} Woolmart. All rights reserved.</p>
      </div>
    </footer>
  );
}
