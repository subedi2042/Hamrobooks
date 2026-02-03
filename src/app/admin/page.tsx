import Header from '@/components/Header';
import AdminProductList from './AdminProductList';
import productsData from '@/data/products.json';
import { Product } from '@/types';

// Cast data
const products = productsData as Product[];

export default function AdminPage() {
    return (
        <>
            <Header />
            <main className="container my-8">
                <h1 className="text-3xl font-bold mb-4">Product Management</h1>
                <AdminProductList initialProducts={products} />
            </main>
        </>
    );
}
