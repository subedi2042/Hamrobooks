import Header from '@/components/Header';
import ProductForm from '../ProductForm';

export default function AddProductPage() {
    return (
        <>
            <Header />
            <main className="container my-8">
                <h1 className="text-3xl font-bold mb-4 text-center">Add New Product</h1>
                <ProductForm />
            </main>
        </>
    );
}
