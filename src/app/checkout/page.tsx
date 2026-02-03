'use client';

import Header from '@/components/Header';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/lib/utils';
import { useState } from 'react';
import Link from 'next/link';
import styles from './checkout.module.css';

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
    country: string;
    address: string;
    zip: string;
    city: string;
    state: string;
    cardNumber: string;
    expiry: string;
    cvv: string;
}

export default function CheckoutPage() {
    const { cart, totalPrice, clearCart } = useCart();
    const [formData, setFormData] = useState<FormData>({
        firstName: '',
        lastName: '',
        email: '',
        country: 'us', // Default to US
        address: '',
        zip: '',
        city: '',
        state: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [isLookingUpZip, setIsLookingUpZip] = useState(false);
    const [zipError, setZipError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (cart.length === 0) return;

        // Simulate order processing
        setTimeout(() => {
            setOrderPlaced(true);
            clearCart();
        }, 1500);
    };

    const fetchLocationFromZip = async (zip: string, country: string) => {
        // Basic validation before fetch
        const cleanZip = zip.replace(/\s/g, '');
        if (country === 'us' && cleanZip.length !== 5) return;
        if (country === 'ca' && cleanZip.length < 6) return;

        setIsLookingUpZip(true);
        setZipError('');

        try {
            const response = await fetch(`https://api.zippopotam.us/${country}/${cleanZip}`);
            if (!response.ok) throw new Error('Invalid Zip Code');

            const data = await response.json();
            if (data.places && data.places.length > 0) {
                setFormData(prev => ({
                    ...prev,
                    city: data.places[0]['place name'],
                    state: data.places[0]['state abbreviation'] || data.places[0]['state'],
                }));
            }
        } catch (error) {
            console.error(error);
            setZipError('Could not find location for this zip code.');
        } finally {
            setIsLookingUpZip(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const newData = { ...prev, [name]: value };
            return newData;
        });

        if (name === 'zip') {
            fetchLocationFromZip(value, formData.country);
        }

        if (name === 'country') {
            // Re-validate if zip is already present
            if (formData.zip) {
                fetchLocationFromZip(formData.zip, value);
            }
        }
    };

    if (orderPlaced) {
        return (
            <>
                <Header />
                <main className={`container my-8 ${styles.successContainer}`}>
                    <div className={styles.iconWrapper}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                            <polyline points="22 4 12 14.01 9 11.01"></polyline>
                        </svg>
                    </div>
                    <h1 className="text-3xl font-bold mb-4">Thank You for Your Order!</h1>
                    <p className="text-xl mb-8">Your order has been placed successfully. We&apos;ll send you an email confirmation shortly.</p>
                    <Link href="/" className="btn btn-primary">
                        Back to Home
                    </Link>
                </main>
            </>
        );
    }

    if (cart.length === 0) {
        return (
            <>
                <Header />
                <main className={`container my-8 ${styles.emptyCartContainer}`}>
                    <p className="text-xl mb-4">Your cart is empty. Please add items before checking out.</p>
                    <Link href="/books" className="btn btn-primary">
                        Browse Books
                    </Link>
                </main>
            </>
        );
    }

    return (
        <>
            <Header />
            <main className={styles.checkoutMain}>
                <div className={styles.grid}>
                    {/* Order Summary */}
                    <div className={styles.summaryContainer}>
                        <div className={styles.summaryCard}>
                            <div className={styles.summaryHeader}>
                                <h2 className={styles.summaryTitle}>Order Summary ({cart.reduce((acc, item) => acc + item.quantity, 0)})</h2>
                                <Link href="/cart" className={styles.editCartLink}>Edit Cart</Link>
                            </div>

                            <div className={styles.tableHeader}>
                                <span>Product</span>
                                <span className={styles.textRight}>Price</span>
                                <span className={styles.textCenter}>Qty</span>
                                <span className={styles.textRight}>Totals</span>
                            </div>

                            <div className={styles.summaryItems}>
                                {cart.map((item) => (
                                    <div key={item.product_id} className={styles.summaryTableRow}>
                                        <span className={styles.productName}>{item.product_title}</span>
                                        <span className={styles.textRight}>{formatCurrency(item.price)}</span>
                                        <span className={styles.textCenter}>{item.quantity}</span>
                                        <span className={styles.textRight}>{formatCurrency(parseFloat(item.price || '0') * item.quantity)}</span>
                                    </div>
                                ))}
                            </div>

                            <div className={styles.subtotalLine}>
                                <span>Subtotal</span>
                                <span>{formatCurrency(totalPrice)}</span>
                            </div>

                            <div className={styles.totalRow}>
                                <span>Total</span>
                                <span>{formatCurrency(totalPrice)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Checkout Form */}
                    <div className={styles.formContainer}>
                        <form onSubmit={handleSubmit}>
                            <h2 className={styles.billingTitle}><span>1</span> Billing Details</h2>

                            <div className={styles.row}>
                                <div className={styles.col}>
                                    <label htmlFor="firstName" className={styles.label}>First Name</label>
                                    <input
                                        id="firstName"
                                        type="text"
                                        name="firstName"
                                        required
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className={styles.input}
                                    />
                                </div>
                                <div className={styles.col}>
                                    <label htmlFor="lastName" className={styles.label}>Last Name</label>
                                    <input
                                        id="lastName"
                                        type="text"
                                        name="lastName"
                                        required
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className={styles.input}
                                    />
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="email" className={styles.label}>Email Address</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    value={formData.email}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="country" className={styles.label}>Country</label>
                                <select
                                    id="country"
                                    name="country"
                                    value={formData.country}
                                    onChange={handleChange}
                                    className={styles.input}
                                >
                                    <option value="us">United States</option>
                                    <option value="ca">Canada</option>
                                </select>
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="address" className={styles.label}>Address</label>
                                <input
                                    id="address"
                                    type="text"
                                    name="address"
                                    required
                                    placeholder="Street Address, P.O. Box, etc."
                                    value={formData.address}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>

                            <div className={styles.formGroup}>
                                <label htmlFor="zip" className={styles.label}>Zip / Postal Code</label>
                                <div className={styles.zipInputWrapper}>
                                    <input
                                        id="zip"
                                        type="text"
                                        name="zip"
                                        required
                                        placeholder={formData.country === 'us' ? '12345' : 'A1A 1A1'}
                                        value={formData.zip}
                                        onChange={handleChange}
                                        className={`${styles.input} ${zipError ? styles.inputError : ''}`}
                                    />
                                    {isLookingUpZip && (
                                        <span className={styles.verifying}>
                                            Verifying...
                                        </span>
                                    )}
                                </div>
                                {zipError && <p className={styles.errorText}>{zipError}</p>}
                                <p className={styles.helperText}>
                                    Enter Zip Code to auto-populate City and State.
                                </p>
                            </div>

                            <div className={styles.row}>
                                <div className={styles.col}>
                                    <label htmlFor="city" className={styles.label}>City</label>
                                    <input
                                        id="city"
                                        type="text"
                                        name="city"
                                        required
                                        value={formData.city}
                                        readOnly
                                        className={`${styles.input} bg-gray-100`}
                                    />
                                </div>
                                <div className={styles.col}>
                                    <label htmlFor="state" className={styles.label}>State / Province</label>
                                    <input
                                        id="state"
                                        type="text"
                                        name="state"
                                        required
                                        value={formData.state}
                                        readOnly
                                        className={`${styles.input} bg-gray-100`}
                                    />
                                </div>
                            </div>

                            <h2 className={styles.sectionHeader}>Payment Details</h2>

                            <div className={styles.formGroup}>
                                <label htmlFor="cardNumber" className={styles.label}>Card Number</label>
                                <input
                                    id="cardNumber"
                                    type="text"
                                    name="cardNumber"
                                    required
                                    placeholder="0000 0000 0000 0000"
                                    value={formData.cardNumber}
                                    onChange={handleChange}
                                    className={styles.input}
                                />
                            </div>

                            <div className={styles.row}>
                                <div className={styles.col}>
                                    <label htmlFor="expiry" className={styles.label}>Expiry Date</label>
                                    <input
                                        id="expiry"
                                        type="text"
                                        name="expiry"
                                        required
                                        placeholder="MM/YY"
                                        value={formData.expiry}
                                        onChange={handleChange}
                                        className={styles.input}
                                    />
                                </div>
                                <div className={styles.col}>
                                    <label htmlFor="cvv" className={styles.label}>CVV</label>
                                    <input
                                        id="cvv"
                                        type="text"
                                        name="cvv"
                                        required
                                        placeholder="123"
                                        value={formData.cvv}
                                        onChange={handleChange}
                                        className={styles.input}
                                    />
                                </div>
                            </div>

                            <button type="submit" className={`btn btn-primary ${styles.submitButton}`}>
                                Place Order
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </>
    );
}
