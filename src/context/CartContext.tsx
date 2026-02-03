'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/types';

// Independent CartItem interface to avoid index signature conflict
export interface CartItem {
    product_id: string;
    product_title: string;
    description: string;
    default_image: string;
    price: string;
    category: string;
    inventory_on_hand: string;
    quantity: number;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (product: Product) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
    totalItems: number;
    totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);

    // Load cart on mount cleanly
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const savedCart = localStorage.getItem('hamrobooks_cart');
            if (savedCart) {
                try {
                    // eslint-disable-next-line
                    setCart(JSON.parse(savedCart));
                } catch (e) {
                    console.error('Failed to parse cart', e);
                }
            }
            setIsInitialized(true);
        }
    }, []);

    // Save cart on change, only after initialization
    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem('hamrobooks_cart', JSON.stringify(cart));
        }
    }, [cart, isInitialized]);

    const addToCart = (product: Product) => {
        setCart((prevCart) => {
            const existingItem = prevCart.find((item) => item.product_id === product.product_id);
            if (existingItem) {
                return prevCart.map((item) =>
                    item.product_id === product.product_id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            const newItem: CartItem = {
                product_id: product.product_id,
                product_title: product.product_title,
                description: product.description,
                default_image: product.default_image,
                price: product.price,
                category: product.category,
                inventory_on_hand: product.inventory_on_hand,
                quantity: 1
            };

            return [...prevCart, newItem];
        });
        alert(`Added "${product.product_title}" to cart!`);
    };

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity < 1) {
            removeFromCart(productId);
            return;
        }

        setCart((prevCart) =>
            prevCart.map((item) =>
                item.product_id === productId ? { ...item, quantity } : item
            )
        );
    };

    const removeFromCart = (productId: string) => {
        setCart((prevCart) => prevCart.filter((item) => item.product_id !== productId));
    };

    const clearCart = () => {
        setCart([]);
    };

    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    const totalPrice = cart.reduce((acc, item) => {
        // Check if price exists and is valid string before parsing
        const p = item.price ? parseFloat(item.price) : 0;
        return acc + (isNaN(p) ? 0 : p) * item.quantity;
    }, 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, clearCart, totalItems, totalPrice }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
