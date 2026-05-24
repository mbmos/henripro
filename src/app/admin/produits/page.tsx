import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Gestion des produits',
};

export default async function AdminProduitsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl font-bold text-secondary">Gestion des produits</h1>
          <p className="text-text-light text-sm mt-1">{products.length} produit(s) en stock</p>
        </div>
        <Link href="/admin/produits/nouveau">
          <Button>+ Ajouter un produit</Button>
        </Link>
      </div>

      <Card padding="none">
        {products.length === 0 ? (
          <div className="p-10 text-center text-text-light">Aucun produit</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-alt">
                  <th className="text-left p-4 font-semibold text-text">Nom</th>
                  <th className="text-left p-4 font-semibold text-text">Marque</th>
                  <th className="text-left p-4 font-semibold text-text">Prix</th>
                  <th className="text-left p-4 font-semibold text-text">Catégorie</th>
                  <th className="text-left p-4 font-semibold text-text">Vedette</th>
                  <th className="text-right p-4 font-semibold text-text">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-b border-border hover:bg-surface-alt transition-smooth">
                    <td className="p-4 font-medium text-secondary">{p.name}</td>
                    <td className="p-4 text-text-light text-xs">{p.brand}</td>
                    <td className="p-4 font-semibold text-primary">{p.price.toLocaleString('fr-CD')} FC</td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded-lg text-xs bg-surface-alt">
                        {p.category === 'marques_propres' ? 'Propre' : 'Internationale'}
                      </span>
                    </td>
                    <td className="p-4 text-center">{p.featured ? '✓' : '—'}</td>
                    <td className="p-4 text-right space-x-2">
                      <Link href={`/admin/produits/${p.id}/modifier`}>
                        <Button variant="ghost" size="sm">Éditer</Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
