'use client';

import Header from '@/components/Header';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import styles from './cart.module.css';

export default function CartPage() {
    const { cart, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();

    return (
        <>
            <Header />
            <main className="container">
                <div className={styles.pageHeader}>
                    <h1 className={styles.pageTitle}>Shopping Cart</h1>
                    <div className={styles.topActions}>
                        <div className={styles.breadcrumb}>
                            <Link href="/books" className={styles.breadcrumbLink}>&larr; Back to Shop</Link>
                        </div>
                        {cart.length > 0 && (
                            <div className={styles.rightActionsColumn}>
                                <div className={styles.topBtnGroup}>
                                    <button onClick={clearCart} className={styles.emptyCartBtn}>
                                        Empty Cart
                                    </button>
                                    <Link href="/checkout" className={styles.checkoutBtnTop}>
                                        Checkout Now
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className={styles.cartContainer}>
                    {cart.length === 0 ? (
                        <div className={styles.emptyContainer}>
                            <p className="text-xl mb-4">Your cart is empty.</p>
                            <Link href="/books" className="btn btn-primary">
                                Start Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className={styles.cartTable}>
                            <div className={styles.tableHeader}>
                                <div className={styles.colProduct}>Product</div>
                                <div className={styles.colItem}>Item</div>
                                <div className={styles.colQty}>Qty</div>
                                <div className={styles.colTotal}>Total</div>
                            </div>

                            <div className={styles.tableBody}>
                                {cart.map((item) => (
                                    <div key={item.product_id} className={styles.tableRow}>
                                        <div className={styles.colProduct}>
                                            <div className={styles.imageBox}>
                                                {item.default_image && (
                                                    <Image
                                                        src={item.default_image}
                                                        alt={item.product_title}
                                                        width={120}
                                                        height={170}
                                                        className={styles.productImg}
                                                    />
                                                )}
                                            </div>
                                        </div>

                                        <div className={styles.colItem}>
                                            <h3 className={styles.productTitle}>{item.product_title}</h3>
                                            <p className={styles.productPrice}>Price: {formatCurrency(item.price)}</p>
                                            <button
                                                onClick={() => removeFromCart(item.product_id)}
                                                className={styles.removeLink}
                                            >
                                                Remove Item
                                            </button>
                                        </div>

                                        <div className={styles.colQty}>
                                            <input
                                                type="number"
                                                min="1"
                                                title="Update Quantity"
                                                placeholder="1"
                                                value={item.quantity}
                                                onChange={(e) => updateQuantity(item.product_id, parseInt(e.target.value) || 1)}
                                                className={styles.qtyInput}
                                            />
                                        </div>

                                        <div className={styles.colTotal}>
                                            <span className={styles.rowTotal}>
                                                {formatCurrency((parseFloat(item.price) * item.quantity).toString())}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.cartFooter}>
                                <div className={styles.subtotalLine}>
                                    Subtotal: {formatCurrency(totalPrice.toString())}
                                </div>
                                <div className={styles.bottomActions}>
                                    <button onClick={clearCart} className={styles.emptyCartBtn}>
                                        Empty Cart
                                    </button>
                                    <Link href="/checkout" className={styles.checkoutBtnBottom}>
                                        Checkout
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </>
    );
}
