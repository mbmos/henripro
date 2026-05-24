import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { Card } from '@/components/ui/Card';
import { ORDER_STATUS_LABELS } from '@/types';

export const metadata: Metadata = {
  title: 'Gestion des commandes',
};

export default async function AdminCommandesPage() {
  const orders = await prisma.order.findMany({
    include: { product: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-secondary">Gestion des commandes</h1>
        <p className="text-text-light text-sm mt-1">{orders.length} commande(s)</p>
      </div>

      <Card padding="none">
        {orders.length === 0 ? (
          <div className="p-10 text-center text-text-light">Aucune commande</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-surface-alt">
                  <th className="text-left p-4 font-semibold text-text">Date</th>
                  <th className="text-left p-4 font-semibold text-text">Client</th>
                  <th className="text-left p-4 font-semibold text-text">Produit</th>
                  <th className="text-left p-4 font-semibold text-text">Quantité</th>
                  <th className="text-left p-4 font-semibold text-text">Téléphone</th>
                  <th className="text-left p-4 font-semibold text-text">Statut</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-border hover:bg-surface-alt transition-smooth">
                    <td className="p-4 text-xs text-text-light">{new Date(order.createdAt).toLocaleDateString('fr-CD')}</td>
                    <td className="p-4 font-medium text-secondary">{order.customerName}</td>
                    <td className="p-4 text-text-light">{order.product.name}</td>
                    <td className="p-4">{order.quantity}</td>
                    <td className="p-4 text-sm font-mono">{order.phone}</td>
                    <td className="p-4">
                      <span
                        className="px-2 py-1 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor:
                            order.status === 'en_attente'
                              ? 'rgba(245, 158, 11, 0.1)'
                              : order.status === 'confirmee'
                              ? 'rgba(16, 185, 129, 0.1)'
                              : order.status === 'livree'
                              ? 'rgba(59, 130, 246, 0.1)'
                              : 'rgba(239, 68, 68, 0.1)',
                          color:
                            order.status === 'en_attente'
                              ? '#F59E0B'
                              : order.status === 'confirmee'
                              ? '#10B981'
                              : order.status === 'livree'
                              ? '#3B82F6'
                              : '#EF4444',
                        }}
                      >
                        {ORDER_STATUS_LABELS[order.status as keyof typeof ORDER_STATUS_LABELS]}
                      </span>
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
