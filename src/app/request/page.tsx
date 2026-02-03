'use client';

import Header from '@/components/Header';
import { useState } from 'react';
import styles from './request.module.css';
import Link from 'next/link';

export default function RequestPage() {
    const [formData, setFormData] = useState({
        name: '',
        bookTitle: '',
        publication: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (error) setError('');
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        // Validation: At least one field must be filled
        const isEmpty = !formData.name.trim() && !formData.bookTitle.trim() && !formData.publication.trim() && !formData.message.trim();

        if (isEmpty) {
            setError('Please fill in at least one field to submit your request.');
            return;
        }

        try {
            const response = await fetch('/api/request', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Something went wrong');
            }

            if (data.simulated) {
                console.log('Email simulated (missing credentials)');
            }

            setSubmitted(true);
        } catch (err: unknown) {
            const errorMessage = err instanceof Error ? err.message : 'Failed to submit request. Please try again.';
            setError(errorMessage);
        }
    };

    if (submitted) {
        return (
            <>
                <Header />
                <main className={styles.container}>
                    <div className={styles.card}>
                        <div className={styles.successMessage}>
                            <svg xmlns="http://www.w3.org/2000/svg" className={styles.successIcon} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <h2 className="text-2xl font-bold mb-4">Request Received!</h2>
                            <p className="text-muted mb-6">Thank you for your request. We will review it and do our best to add this book to our collection soon.</p>
                            <Link href="/books" className="btn btn-primary">
                                Browse Books
                            </Link>
                            <br />
                            <Link href="/" className={styles.backLink}>
                                Back to Home
                            </Link>
                        </div>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Header />
            <main className={styles.container}>
                <h1 className={styles.title}>Request a Book</h1>
                <div className={styles.card}>
                    <p className="text-muted mb-6 text-center">
                        Can&apos;t find what you&apos;re looking for? Let us know, and we&apos;ll try to get it for you!
                    </p>
                    <form onSubmit={handleSubmit}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name" className={styles.label}>Your Name</label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                className={styles.input}
                                placeholder="Your Name"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="bookTitle" className={styles.label}>Book Title</label>
                            <input
                                id="bookTitle"
                                name="bookTitle"
                                type="text"
                                className={styles.input}
                                placeholder="Name of the book"
                                value={formData.bookTitle}
                                onChange={handleChange}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="publication" className={styles.label}>Publication</label>
                            <input
                                id="publication"
                                name="publication"
                                type="text"
                                className={styles.input}
                                placeholder="Publication House (optional)"
                                value={formData.publication}
                                onChange={handleChange}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="message" className={styles.label}>Message</label>
                            <textarea
                                id="message"
                                name="message"
                                className={styles.textarea}
                                placeholder="Any additional details or comments..."
                                value={formData.message}
                                onChange={handleChange}
                            />
                        </div>

                        {error && <p className={styles.error}>{error}</p>}

                        <button type="submit" className={`btn btn-primary ${styles.submitButton}`}>
                            Submit Request
                        </button>
                    </form>
                </div>
            </main>
        </>
    );
}
