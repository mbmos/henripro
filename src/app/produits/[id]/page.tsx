import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { CATEGORY_LABELS } from '@/types';
import type { ProductCategory } from '@/types';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) return { title: 'Produit introuvable' };
  return { title: product.name, description: product.description };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) notFound();

  return (
    <div className="bg-surface min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-text-light mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-primary transition-smooth">Accueil</Link>
          <span>/</span>
          <Link href="/produits" className="hover:text-primary transition-smooth">Produits</Link>
          <span>/</span>
          <span className="text-text">{product.name}</span>
        </nav>

        <div className="bg-white rounded-2xl border border-border shadow-card overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-72 md:h-full min-h-72 bg-surface-alt flex items-center justify-center p-8">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-8"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {product.featured && (
                <div className="absolute top-4 left-4">
                  <Badge variant="accent">✦ Produit vedette</Badge>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="p-8 flex flex-col gap-5">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant={product.category === 'marques_propres' ? 'primary' : 'secondary'}>
                    {CATEGORY_LABELS[product.category as ProductCategory]}
                  </Badge>
                </div>
                <p className="text-sm font-medium text-text-light mb-1">{product.brand}</p>
                <h1 className="font-heading text-2xl sm:text-3xl font-bold text-secondary">
                  {product.name}
                </h1>
              </div>

              <p className="text-text-light leading-relaxed">{product.description}</p>

              <div className="py-4 border-t border-b border-border">
                <span className="text-3xl font-bold font-heading text-primary">
                  {product.price.toLocaleString('fr-CD')} FC
                </span>
                <span className="text-sm text-text-light ml-2">par unité</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href={`/commande/${product.id}`} className="flex-1">
                  <Button size="lg" className="w-full">
                    Commander ce produit
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" size="lg">
                    Renseignements
                  </Button>
                </Link>
              </div>

              <div className="text-xs text-text-light border-t border-border pt-4">
                <p>📞 Commander par téléphone : +243 819 901 234</p>
              </div>
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="mt-8">
          <Link href="/produits">
            <Button variant="ghost" size="sm">
              ← Retour au catalogue
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
