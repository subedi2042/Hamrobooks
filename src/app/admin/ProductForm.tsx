'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Product } from '@/types';
import Image from 'next/image';
import styles from './ProductForm.module.css';

interface ProductFormProps {
    initialData?: Product;
    isEdit?: boolean;
}

export default function ProductForm({ initialData, isEdit }: ProductFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        product_title: initialData?.product_title || '',
        description: initialData?.description || '',
        price: initialData?.price || '',
        category: initialData?.category || '',
        inventory_on_hand: initialData?.inventory_on_hand || '10',
        default_image: initialData?.default_image || '',
        images: initialData?.images || [],
        product_id: initialData?.product_id || '',
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/products', {
                method: isEdit ? 'PUT' : 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                router.push('/admin');
                router.refresh();
            } else {
                alert('Failed to save product');
            }
        } catch (error) {
            console.error(error);
            alert('Error saving product');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleImageChange = (index: number, value: string) => {
        const newImages = [...formData.images];
        newImages[index] = value;
        setFormData({ ...formData, images: newImages });
    };

    const handleAddImage = () => {
        setFormData({ ...formData, images: [...formData.images, ''] });
    };

    const handleRemoveImage = (index: number) => {
        const newImages = formData.images.filter((_, i) => i !== index);
        setFormData({ ...formData, images: newImages });
    };

    const handleFileUpload = async (file: File, isMain: boolean, index?: number) => {
        const formDataUpload = new FormData();
        formDataUpload.append('file', file);

        try {
            setLoading(true);
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formDataUpload,
            });
            const data = await res.json();

            if (data.url) {
                if (isMain) {
                    setFormData(prev => ({ ...prev, default_image: data.url }));
                } else if (index !== undefined) {
                    handleImageChange(index, data.url);
                }
            } else {
                alert('Upload failed');
            }
        } catch (error) {
            console.error('Upload error:', error);
            alert('Error uploading file');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.formWrapper}>
            <form onSubmit={handleSubmit} className={styles.formContainer}>
                <div className={styles.formHeader}>
                    <h2>{isEdit ? 'Edit Book Details' : 'Add New Book'}</h2>
                    <p>Update information and manage cover images.</p>
                </div>

                <div className={styles.formBody}>
                    <div className={styles.formSection}>
                        <label htmlFor="product_title" className={styles.label}>Book Title</label>
                        <input
                            id="product_title"
                            name="product_title"
                            required
                            type="text"
                            value={formData.product_title}
                            onChange={handleChange}
                            placeholder="Enter the title of the book"
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.row}>
                        <div>
                            <label htmlFor="price" className={styles.label}>Price ($)</label>
                            <input
                                id="price"
                                name="price"
                                required
                                type="number"
                                step="0.01"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="0.00"
                                className={styles.input}
                            />
                        </div>
                        <div>
                            <label htmlFor="inventory_on_hand" className={styles.label}>Available Stock</label>
                            <input
                                id="inventory_on_hand"
                                name="inventory_on_hand"
                                required
                                type="number"
                                value={formData.inventory_on_hand}
                                onChange={handleChange}
                                placeholder="Quantity"
                                className={styles.input}
                            />
                        </div>
                    </div>

                    <div className={styles.formSection}>
                        <label htmlFor="category" className={styles.label}>Category</label>
                        <input
                            id="category"
                            name="category"
                            type="text"
                            value={formData.category}
                            onChange={handleChange}
                            placeholder="e.g. Fiction, Poetry"
                            className={styles.input}
                        />
                    </div>

                    <div className={styles.formSection}>
                        <label htmlFor="description" className={styles.label}>Description (HTML Supported)</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={6}
                            placeholder="Write a brief summary or details..."
                            className={styles.textarea}
                        />
                    </div>

                    <div className={styles.mediaDivider}>
                        <h3 className={styles.sectionTitle}>Cover & Gallery</h3>

                        <div className={styles.mediaCard}>
                            <div className={styles.mediaInputs}>
                                <label className={`${styles.label} ${styles.labelNormal}`}>Principal Cover Image</label>
                                <input
                                    title="Cover Image URL"
                                    aria-label="Cover Image URL"
                                    type="text"
                                    name="default_image"
                                    value={formData.default_image}
                                    onChange={handleChange}
                                    placeholder="Paste image URL here..."
                                    className={`${styles.input} ${styles.inputMarginBottom}`}
                                />
                                <div className={styles.uploadPlaceholder}>
                                    <span className={styles.uploadPlaceholderText}>Or drag & drop or click to upload</span>
                                    <input
                                        title="Upload Cover File"
                                        aria-label="Upload Cover File"
                                        type="file"
                                        accept="image/*"
                                        className={styles.hiddenFileInput}
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) handleFileUpload(file, true);
                                        }}
                                    />
                                </div>
                            </div>

                            {formData.default_image && (
                                <div className={styles.previewContainer}>
                                    <div className={styles.previewBox}>
                                        <Image
                                            src={formData.default_image}
                                            alt="Main Preview"
                                            fill
                                            unoptimized
                                            className={styles.containedImage}
                                        />
                                    </div>
                                    <span className={styles.previewLabel}>PREVIEW</span>
                                </div>
                            )}
                        </div>

                        <div className={styles.formSection}>
                            <label className={styles.label}>Additional Media</label>
                            <div className={styles.galleryGrid}>
                                {formData.images.map((img, index) => (
                                    <div key={index} className={styles.galleryCard}>
                                        <div className={styles.galleryCardHeader}>
                                            <span className={styles.slotLabel}>SLOT {index + 1}</span>
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveImage(index)}
                                                className={styles.removeBtn}
                                            >
                                                REMOVE
                                            </button>
                                        </div>
                                        <input
                                            title={`Gallery Image ${index + 1} URL`}
                                            aria-label={`Gallery Image ${index + 1} URL`}
                                            type="text"
                                            value={img}
                                            onChange={(e) => handleImageChange(index, e.target.value)}
                                            placeholder="Image URL..."
                                            className={`${styles.input} ${styles.inputSmall}`}
                                        />
                                        <div className={styles.browseFileBtn}>
                                            <span className={styles.browseFileText}>BROWSE FILE</span>
                                            <input
                                                title={`Upload Gallery File ${index + 1}`}
                                                aria-label={`Upload Gallery File ${index + 1}`}
                                                type="file"
                                                accept="image/*"
                                                className={styles.hiddenFileInput}
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) handleFileUpload(file, false, index);
                                                }}
                                            />
                                        </div>
                                        {img && (
                                            <div className={styles.galleryPreviewSmall}>
                                                <Image
                                                    src={img}
                                                    alt={`Gallery ${index}`}
                                                    fill
                                                    unoptimized
                                                    className={styles.containedImage}
                                                />
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    onClick={handleAddImage}
                                    className={styles.addGalleryBtn}
                                >
                                    <span className={styles.plusIcon}>+</span>
                                    <span className={styles.addSlotText}>Add Gallery Slot</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.formFooter}>
                    <button
                        type="submit"
                        className={styles.mainSubmitBtn}
                        disabled={loading}
                    >
                        {loading ? 'PROCESSING...' : (isEdit ? 'UPDATE PRODUCT' : 'SAVE NEW PRODUCT')}
                    </button>
                </div>
            </form>
        </div>
    );
}
