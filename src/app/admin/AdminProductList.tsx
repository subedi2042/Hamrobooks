'use client';

import { Product } from '@/types';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './AdminProductList.module.css';

interface Props {
    initialProducts: Product[];
}

export default function AdminProductList({ initialProducts }: Props) {
    // Use state to allow filtering, even if setProducts isn't used for mutations yet
    const [products] = useState(initialProducts);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = products.filter(p =>
        p.product_title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className={styles.controls}>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={styles.search}
                />
                <Link href="/admin/add" className="btn btn-primary">
                    Add New Product
                </Link>
            </div>

            <div className={styles.tableContainer}>
                <table className={styles.table}>
                    <thead className={styles.thead}>
                        <tr>
                            <th className={styles.th}>Image</th>
                            <th className={styles.th}>Title</th>
                            <th className={styles.th}>Price</th>
                            <th className={styles.th}>Stock</th>
                            <th className={styles.th}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map((product, index) => (
                            <tr key={product.product_id || `product-${index}`} className={styles.tr}>
                                <td className={styles.td}>
                                    {product.default_image && (
                                        <Image
                                            src={product.default_image}
                                            alt={product.product_title}
                                            width={40}
                                            height={40}
                                            className={styles.image}
                                        />
                                    )}
                                </td>
                                <td className={styles.td}>{product.product_title}</td>
                                <td className={styles.td}>${product.price}</td>
                                <td className={styles.td}>{product.inventory_on_hand}</td>
                                <td className={styles.td}>
                                    <Link href={`/admin/edit/${product.product_id}`} className={styles.editLink}>
                                        Edit
                                    </Link>
                                    {/* Delete functionality would go here */}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
