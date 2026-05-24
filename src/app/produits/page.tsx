import type { Metadata } from 'next';
import { Suspense } from 'react';
import { prisma } from '@/lib/prisma';
import ProductCard from '@/components/products/ProductCard';
import ProductFilter from '@/components/products/ProductFilter';
import { LoadingSpinner } from '@/components/ui/Card';
import { CATEGORY_LABELS } from '@/types';
import type { ProductCategory } from '@/types';

export const metadata: Metadata = {
  title: 'Nos Produits',
  description: 'Découvrez le catalogue complet des produits BELTEXCO — marques propres et marques internationales.',
};

interface PageProps {
  searchParams: Promise<{ category?: string; brand?: string }>;
}

async function ProductList({ searchParams }: { searchParams: { category?: string; brand?: string } }) {
  const where: Record<string, unknown> = {};
  if (searchParams.category) where.category = searchParams.category;
  if (searchParams.brand) where.brand = searchParams.brand;

  const products = await prisma.product.findMany({
    where,
    orderBy: [{ featured: 'desc' }, { name: 'asc' }],
  });

  const title = searchParams.category
    ? CATEGORY_LABELS[searchParams.category as ProductCategory]
    : 'Tous les produits';

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-heading text-xl font-bold text-secondary">{title}</h2>
          <p className="text-sm text-text-light">{products.length} produit{products.length !== 1 ? 's' : ''}</p>
        </div>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">🔍</p>
          <p className="text-text-light">Aucun produit trouvé pour ces critères.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} product={p as any} />
          ))}
        </div>
      )}
    </div>
  );
}

export default async function ProduitsPage({ searchParams }: PageProps) {
  const sp = await searchParams;

  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <div className="bg-secondary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-inverted mb-2">
            Nos Produits
          </h1>
          <p className="text-gray-400">
            Marques propres BELTEXCO et grandes marques internationales
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar filtres */}
          <aside className="lg:w-56 shrink-0">
            <div className="bg-white rounded-2xl p-5 border border-border shadow-card sticky top-24">
              <Suspense>
                <ProductFilter />
              </Suspense>
            </div>
          </aside>

          {/* Grille produits */}
          <div className="flex-1">
            <Suspense fallback={<LoadingSpinner label="Chargement des produits..." className="py-20" />}>
              <ProductList searchParams={sp} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
