import Header from '@/components/Header';
import productsData from '@/data/products.json';
import { Product } from '@/types';
import { formatCurrency } from '@/lib/utils';
import styles from './page.module.css';
import { notFound } from 'next/navigation';
import ProductImageGallery from '@/components/ProductImageGallery';
import AddToCartButton from '@/components/AddToCartButton';

// Cast data
const products = productsData as Product[];

// Generate segments for static export (optional but good for performance)
export async function generateStaticParams() {
    return products.map((product) => ({
        id: product.product_id,
    }));
}

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function ProductPage({ params }: PageProps) {
    const { id } = await params;

    const product = products.find((p) => p.product_id === id);

    if (!product) {
        notFound();
    }

    // Author extraction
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

    const stock = parseInt(product.inventory_on_hand || '0', 10);
    const isOutOfStock = stock <= 0;

    // Combine images for the gallery
    const allImages = [
        product.default_image,
        ...(product.images || [])
    ].filter(Boolean) as string[];

    return (
        <>
            <Header />
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Image Column */}
                    <div>
                        <ProductImageGallery images={allImages} title={title} />
                    </div>

                    {/* Info Column */}
                    <div className={styles.info}>
                        <div className={styles.category}>{product.category}</div>
                        <h1 className={styles.title}>{title}</h1>
                        {author && <p className={styles.author}>by {author}</p>}

                        <div className={styles.priceBlock}>
                            <div className={styles.price}>{formatCurrency(product.price)}</div>
                            <div className={`${styles.stock} ${isOutOfStock ? styles.out : stock < 5 ? styles.low : ''}`}>
                                {isOutOfStock ? 'Out of Stock' : stock < 5 ? `Only ${stock} left in stock!` : 'In Stock'}
                            </div>

                            <div className={styles.actions}>
                                <AddToCartButton
                                    product={product}
                                    disabled={isOutOfStock}
                                    className={`btn btn-primary ${styles.addToCart}`}
                                />
                            </div>
                        </div>

                        <div className={styles.description}>
                            <h2 className={styles.descriptionTitle}>Description</h2>
                            <div
                                className={styles.descriptionContent}
                                dangerouslySetInnerHTML={{ __html: product.description }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <footer className={styles.footer}>
                <div className="container text-center">
                    <p>&copy; {new Date().getFullYear()} HamroBooks. All rights reserved.</p>
                </div>
            </footer>
        </>
    );
}
