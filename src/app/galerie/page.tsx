import type { Metadata } from 'next';
import { Suspense } from 'react';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import { LoadingSpinner } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Galerie',
  description: 'Découvrez nos produits et nos activités en images.',
};

async function GalleryGrid() {
  const products = await prisma.product.findMany({
    select: { id: true, name: true, image: true, brand: true },
    take: 12,
  });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <div
          key={product.id}
          className="relative h-64 rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-smooth group"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain bg-surface-alt p-6 group-hover:scale-105 transition-smooth"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-smooth flex flex-col justify-end p-4">
            <p className="text-white text-sm font-medium">{product.name}</p>
            <p className="text-gray-300 text-xs">{product.brand}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function GalleriePage() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <div className="bg-secondary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-inverted mb-2">
            Galerie
          </h1>
          <p className="text-gray-400">Nos produits et nos activités</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Suspense fallback={<div className="flex justify-center py-20"><LoadingSpinner label="Chargement..." /></div>}>
          <GalleryGrid />
        </Suspense>
      </div>
    </div>
  );
}
