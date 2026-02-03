import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs/promises';
import { Product } from '@/types';

const dataFilePath = path.join(process.cwd(), 'src/data/products.json');

async function getProducts(): Promise<Product[]> {
    const data = await fs.readFile(dataFilePath, 'utf8');
    return JSON.parse(data);
}

async function saveProducts(products: Product[]) {
    await fs.writeFile(dataFilePath, JSON.stringify(products, null, 2));
}

export async function GET() {
    try {
        const products = await getProducts();
        return NextResponse.json(products);
    } catch {
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const newProduct: Product = await request.json();
        const products = await getProducts();

        // Generate ID if not provided (simple logic)
        if (!newProduct.product_id) {
            newProduct.product_id = Math.random().toString(36).substr(2, 9);
        }

        products.unshift(newProduct);
        await saveProducts(products);

        return NextResponse.json(newProduct, { status: 201 });
    } catch {
        return NextResponse.json({ error: 'Failed to save product' }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const updatedProduct: Product = await request.json();
        const products = await getProducts();

        const index = products.findIndex(p => p.product_id === updatedProduct.product_id);
        if (index !== -1) {
            products[index] = { ...products[index], ...updatedProduct };
            await saveProducts(products);
            return NextResponse.json(updatedProduct);
        }

        return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    } catch {
        return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
    }
}
