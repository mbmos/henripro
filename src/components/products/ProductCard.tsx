import Link from 'next/link';
import Image from 'next/image';
import Badge from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { Product } from '@/types';
import { CATEGORY_LABELS } from '@/types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-smooth flex flex-col overflow-hidden">
      {/* Image */}
      <div className="relative h-48 bg-surface-alt overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4 group-hover:scale-105 transition-smooth"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {product.featured && (
          <div className="absolute top-3 left-3">
            <Badge variant="accent">✦ Vedette</Badge>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <Badge variant={product.category === 'marques_propres' ? 'primary' : 'secondary'}>
            {product.category === 'marques_propres' ? 'Marque propre' : 'Internationale'}
          </Badge>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 gap-3">
        <div>
          <p className="text-xs font-medium text-text-light mb-1">{product.brand}</p>
          <h3 className="font-heading font-semibold text-text text-base leading-snug line-clamp-2">
            {product.name}
          </h3>
        </div>
        <p className="text-sm text-text-light line-clamp-2 flex-1">{product.description}</p>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-border">
          <span className="font-bold text-primary text-base font-heading">
            {product.price.toLocaleString('fr-CD')} FC
          </span>
          <div className="flex gap-2">
            <Link href={`/produits/${product.id}`}>
              <Button variant="ghost" size="sm">Détails</Button>
            </Link>
            <Link href={`/commande/${product.id}`}>
              <Button size="sm">Commander</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
