'use client';

import { useState } from 'react';
import Image from 'next/image';
import styles from './ProductImageGallery.module.css';

interface ProductImageGalleryProps {
    images: string[];
    title: string;
}

export default function ProductImageGallery({ images, title }: ProductImageGalleryProps) {
    const [activeImage, setActiveImage] = useState(images[0] || '');

    if (images.length === 0) {
        return (
            <div className={styles.mainImageWrapper}>
                <div className="text-muted">No Image Available</div>
            </div>
        );
    }

    return (
        <div className={styles.gallery}>
            <div className={styles.mainImageWrapper}>
                <Image
                    src={activeImage}
                    alt={title}
                    fill
                    className={styles.mainImage}
                    priority
                />
            </div>

            {images.length > 1 && (
                <div className={styles.thumbnails}>
                    {images.map((img, idx) => (
                        <button
                            key={idx}
                            title={`View image ${idx + 1}`}
                            aria-label={`View image ${idx + 1}`}
                            className={`${styles.thumbnail} ${activeImage === img ? styles.active : ''}`}
                            onClick={() => setActiveImage(img)}
                        >
                            <Image
                                src={img}
                                alt={`${title} - view ${idx + 1}`}
                                fill
                                className={styles.thumbImage}
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
