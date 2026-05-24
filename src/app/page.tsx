import type { Metadata } from 'next';
import { Suspense } from 'react';
import HeroSection from '@/components/home/HeroSection';
import { CategoriesPreview, WhyBeltexco, CTASection } from '@/components/home/CTASection';
import ProductCard from '@/components/products/ProductCard';
import { LoadingSpinner } from '@/components/ui/Card';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = {
  title: 'BELTEXCO — Votre partenaire de confiance depuis 1922',
};

async function FeaturedProducts() {
  const products = await prisma.product.findMany({
    where: { featured: true },
    orderBy: { createdAt: 'desc' },
    take: 6,
  });

  if (products.length === 0) return null;

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary mb-2">
              Produits Vedettes
            </h2>
            <p className="text-text-light">Notre sélection incontournable</p>
          </div>
          <a
            href="/produits"
            className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
          >
            Tout voir
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product as any} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <Suspense fallback={<div className="py-20 flex justify-center"><LoadingSpinner label="Chargement des produits..." /></div>}>
        <FeaturedProducts />
      </Suspense>
      <CategoriesPreview />
      <WhyBeltexco />
      <CTASection />
    </>
  );
}
