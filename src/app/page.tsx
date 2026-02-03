import Header from '@/components/Header';
import Link from 'next/link';
import BookCard from '@/components/BookCard';
import productsData from '@/data/products.json';
import { Product } from '@/types';
import styles from './page.module.css';

// Cast data to Product[]
const products = productsData as Product[];

export default function Home() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className="container">
            <h1 className={`text-3xl ${styles.heroTitle}`}>
              Discover Nepali Literature <br />in the USA
            </h1>
            <p className={styles.heroText}>
              From classic masterpieces to contemporary bestsellers. We bring the heart of Nepal to your doorstep.
            </p>
            <div className={styles.heroButtons}>
              <Link href="/books" className={`btn ${styles.browseButton}`}>
                Browse Collection
              </Link>
              <Link href="/request" className={`btn ${styles.suggestButton}`}>
                Request a Book
              </Link>
            </div>
          </div>
        </section>

        {/* Featured Section */}
        <section className="container my-8">
          <div className={styles.sectionHeader}>
            <h2 className="text-3xl font-bold">Featured Books</h2>
            <a href="/books" className="btn btn-secondary">
              View All
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.slice(0, 8).map((product) => (
              <BookCard key={product.product_id} product={product} />
            ))}
          </div>
        </section>

        {/* Categories / Why Us Section */}
        <section className={styles.whySection}>
          <div className="container">
            <h2 className="text-3xl font-bold text-center mb-4">Why HamroBooks?</h2>
            <div className={`grid md:grid-cols-3 gap-4 ${styles.featureGrid}`}>
              <div className="card p-4 text-center">
                <div className={styles.featureIcon}>📚</div>
                <h3 className="text-xl font-bold mb-4">Wide Selection</h3>
                <p className="text-muted">Thousands of titles from top Nepali publishers and authors.</p>
              </div>
              <div className="card p-4 text-center">
                <div className={styles.featureIcon}>🚀</div>
                <h3 className="text-xl font-bold mb-4">Fast Shipping</h3>
                <p className="text-muted">Reliable delivery across the United States. Get your books in days.</p>
              </div>
              <div className="card p-4 text-center">
                <div className={styles.featureIcon}>💝</div>
                <h3 className="text-xl font-bold mb-4">Community Focused</h3>
                <p className="text-muted">Supporting Nepali literature and authors globally.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className="container text-center">
          <p>&copy; {new Date().getFullYear()} HamroBooks. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
