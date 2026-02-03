import Header from '@/components/Header';
import BookCard from '@/components/BookCard';
import productsData from '@/data/products.json';
import { Product } from '@/types';

const products = productsData as Product[];

interface BooksPageProps {
    searchParams?: Promise<{ q?: string }>;
}

export default async function BooksPage({ searchParams }: BooksPageProps) {
    // In Next.js 15+, searchParams is a promise.
    // We await it to get the actual params object.
    const resolvedParams = searchParams ? await searchParams : {};
    const query = resolvedParams.q?.trim().toLowerCase() || '';

    let displayedProducts = products;

    if (query) {
        // Scoring logic for "most matched on top"
        displayedProducts = products
            .map((product) => {
                let score = 0;
                const title = product.product_title.toLowerCase();
                const description = product.description.toLowerCase();
                const category = product.category.toLowerCase();

                // Exact match gets huge bonus
                if (title === query) score += 10;

                // Partial matches
                if (title.includes(query)) score += 3;
                if (category.includes(query)) score += 2;
                if (description.includes(query)) score += 1;

                return { ...product, score };
            })
            // Filter out items with no match
            .filter((p) => p.score > 0)
            // Sort by score descending
            .sort((a, b) => b.score - a.score)
            .map((item) => {
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
                const { score, ...rest } = item;
                return rest as Product;
            });
    }

    return (
        <>
            <Header />
            <main className="container my-8">
                <h1 className="text-3xl font-bold mb-8">
                    {query ? `Search Results for "${resolvedParams.q}"` : 'All Books'}
                </h1>

                {displayedProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {displayedProducts.map((product) => (
                            <BookCard key={product.product_id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-xl text-muted mb-4">No books found matching your search.</p>
                        <a href="/books" className="btn btn-primary">
                            View All Books
                        </a>
                    </div>
                )}
            </main>

            <footer className="footer">
                <div className="container text-center">
                    <p>&copy; {new Date().getFullYear()} HamroBooks. All rights reserved.</p>
                </div>
            </footer>
        </>
    );
}
