import Link from 'next/link';
import { ShoppingBag, Search, Menu } from 'lucide-react';
import styles from './Header.module.css';

export default function Header() {
  return (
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
        <button aria-label="Search" className={styles.iconBtn}><Search size={20} /></button>
        <button aria-label="Cart" className={styles.iconBtn}><ShoppingBag size={20} /></button>
        <button aria-label="Menu" className={styles.menuBtn}><Menu size={20} /></button>
      </div>
    </header>
  );
}
