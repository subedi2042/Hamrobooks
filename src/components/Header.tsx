'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Header.module.css';
import { useCart } from '@/context/CartContext';

export default function Header() {
    const { totalItems } = useCart();
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            router.push(`/books?q=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    return (
        <header className="header">
            <div className={`container ${styles.container}`}>
                <Link href="/" className={styles.logoWrapper}>
                    <Image
                        src="/hamrobooks-logo-v2.png"
                        alt="HamroBooks"
                        width={180}
                        height={60}
                        className={styles.logoImage}
                        priority
                    />
                </Link>

                <form onSubmit={handleSearch} className={styles.searchWrapper}>
                    <input
                        type="text"
                        placeholder="Search books..."
                        className={styles.searchInput}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </form>

                <nav className={styles.nav}>
                    <Link href="/" className={styles.link}>Home</Link>
                    <Link href="/books" className={styles.link}>Books</Link>

                    <Link href="/cart" className={`${styles.link} ${styles.cartLink}`}>
                        Cart
                        {totalItems > 0 && (
                            <span className={styles.cartBadge}>
                                {totalItems}
                            </span>
                        )}
                    </Link>

                    <button className={`btn btn-primary ${styles.signInButton}`}>
                        Sign In
                    </button>
                </nav>
            </div>
        </header>
    );
}
