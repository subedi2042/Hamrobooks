'use client';

import { useCart } from '@/context/CartContext';
import { Product } from '@/types';
import { useState } from 'react';

interface AddToCartButtonProps {
    product: Product;
    disabled?: boolean;
    className?: string;
}

export default function AddToCartButton({ product, disabled, className }: AddToCartButtonProps) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    const handleAdd = () => {
        addToCart(product);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <button
            onClick={handleAdd}
            disabled={disabled}
            className={`${className} ${added ? 'btn-success' : ''}`}
        >
            {added ? 'Added to Cart!' : (disabled ? 'Sold Out' : 'Add to Cart')}
        </button>
    );
}
