import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Tableau de bord',
};

export default async function AdminDashboard() {
  const [productCount, orderCount, contactCount] = await Promise.all([
    prisma.product.count(),
    prisma.order.count(),
    prisma.contact.count(),
  ]);

  const recentOrders = await prisma.order.findMany({
    include: { product: true },
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  const unreadContacts = await prisma.contact.count({ where: { read: false } });

  const stats = [
    { icon: '📦', label: 'Produits', value: productCount, color: 'primary' },
    { icon: '🛒', label: 'Commandes', value: orderCount, color: 'accent' },
    { icon: '💬', label: 'Messages', value: contactCount, color: 'danger', badge: unreadContacts },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-secondary">Tableau de bord</h1>
        <p className="text-text-light text-sm mt-1">Bienvenue sur votre espace administration</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {stats.map((stat) => (
          <Card key={stat.label} padding="md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-text-light text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-secondary font-heading mt-1">{stat.value}</p>
              </div>
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                style={{
                  backgroundColor: `var(--color-${stat.color})15`,
                  color: `var(--color-${stat.color})`,
                }}
              >
                {stat.icon}
              </div>
            </div>
            {stat.badge !== undefined && (
              <p className="text-xs text-danger mt-2">{stat.badge} non lus</p>
            )}
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-xl font-bold text-secondary">Commandes récentes</h2>
          <Link href="/admin/commandes">
            <Button variant="ghost" size="sm">Voir tout →</Button>
          </Link>
        </div>
        <Card padding="none">
          {recentOrders.length === 0 ? (
            <div className="p-6 text-center text-text-light">Aucune commande</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface-alt">
                    <th className="text-left p-4 font-semibold text-text">Client</th>
                    <th className="text-left p-4 font-semibold text-text">Produit</th>
                    <th className="text-left p-4 font-semibold text-text">Quantité</th>
                    <th className="text-left p-4 font-semibold text-text">Statut</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-border hover:bg-surface-alt transition-smooth">
                      <td className="p-4 font-medium">{order.customerName}</td>
                      <td className="p-4">{order.product.name}</td>
                      <td className="p-4">{order.quantity}</td>
                      <td className="p-4">
                        <span
                          className="px-2 py-1 rounded-full text-xs font-medium"
                          style={{
                            backgroundColor:
                              order.status === 'en_attente'
                                ? 'rgba(245, 158, 11, 0.1)'
                                : order.status === 'confirmee'
                                ? 'rgba(16, 185, 129, 0.1)'
                                : 'rgba(107, 114, 128, 0.1)',
                            color:
                              order.status === 'en_attente'
                                ? '#F59E0B'
                                : order.status === 'confirmee'
                                ? '#10B981'
                                : '#6B7280',
                          }}
                        >
                          {order.status === 'en_attente'
                            ? 'En attente'
                            : order.status === 'confirmee'
                            ? 'Confirmée'
                            : order.status === 'livree'
                            ? 'Livrée'
                            : 'Annulée'}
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

      {/* Quick Actions */}
      <div>
        <h2 className="font-heading text-xl font-bold text-secondary mb-4">Actions rapides</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/produits/nouveau">
            <Button>+ Ajouter un produit</Button>
          </Link>
          <Link href="/admin/commandes">
            <Button variant="outline">Gérer les commandes</Button>
          </Link>
          <Link href="/admin/messages">
            <Button variant="outline">Consulter les messages</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
