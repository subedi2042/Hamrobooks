import Header from '@/components/Header';
import ProductForm from '../../ProductForm';
import productsData from '@/data/products.json';
import { Product } from '@/types';
import { notFound } from 'next/navigation';

// Cast data
const products = productsData as Product[];

interface PageProps {
    params: { id: string };
}

export default async function EditProductPage({ params }: PageProps) {
    const { id } = await params;
    const product = products.find((p) => p.product_id === id);

    if (!product) {
        notFound();
    }

    return (
        <>
            <Header />
            <main className="container my-8">
                <h1 className="text-3xl font-bold mb-4 text-center">Edit Product</h1>
                <ProductForm initialData={product} isEdit={true} />
            </main>
        </>
    );
}
