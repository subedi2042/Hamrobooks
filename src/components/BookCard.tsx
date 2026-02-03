'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';
import { formatCurrency } from '@/lib/utils';
import styles from './BookCard.module.css';
import { useCart } from '@/context/CartContext';

interface BookCardProps {
    product: Product;
}

export default function BookCard({ product }: BookCardProps) {
    const { addToCart } = useCart();

    // Try to extract author from title
    let title = product.product_title;
    let author = '';

    if (title.includes(' by ')) {
        const parts = title.split(' by ');
        title = parts[0];
        author = parts[1];
    } else if (title.includes(' By ')) {
        const parts = title.split(' By ');
        title = parts[0];
        author = parts[1];
    }

    // Get primary category
    const category = product.category ? product.category.split(',')[0].trim() : 'Start Reading';

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent navigation to product page
        addToCart(product);
    };

    return (
        <Link href={`/product/${product.product_id}`} className={`card ${styles.card}`}>
            <div className={styles.imageWrapper}>
                {product.default_image ? (
                    <Image
                        src={product.default_image}
                        alt={title}
                        fill
                        className={styles.image}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                ) : (
                    <div className={styles.noImage}>
                        No Image
                    </div>
                )}
            </div>

            <div className={styles.content}>
                <div className={styles.category}>
                    {category}
                </div>

                <h3 className={`text-xl font-bold ${styles.title}`}>
                    {title}
                </h3>

                {author && (
                    <p className={styles.author}>
                        by {author}
                    </p>
                )}

                <div className={styles.footer}>
                    <span className={`text-xl font-bold ${styles.price}`}>
                        {formatCurrency(product.price)}
                    </span>

                    <button
                        className={`btn btn-primary ${styles.button}`}
                        onClick={handleAddToCart}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </Link>
    );
}
