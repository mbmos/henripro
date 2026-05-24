import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { Card } from '@/components/ui/Card';
import { CONTACT_TYPE_LABELS } from '@/types';

export const metadata: Metadata = {
  title: 'Gestion des messages',
};

export default async function AdminMessagesPage() {
  const contacts = await prisma.contact.findMany({
    orderBy: [{ read: 'asc' }, { createdAt: 'desc' }],
  });

  const unread = contacts.filter((c) => !c.read).length;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-bold text-secondary">Messages de contact</h1>
        <p className="text-text-light text-sm mt-1">{unread} non lu(s) / {contacts.length} total</p>
      </div>

      <div className="space-y-3">
        {contacts.length === 0 ? (
          <Card padding="md" className="text-center text-text-light">Aucun message</Card>
        ) : (
          contacts.map((contact) => (
            <Card key={contact.id} padding="md" className={!contact.read ? 'border-primary bg-blue-50' : ''}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-secondary">{contact.name}</h3>
                    <span
                      className="px-2 py-0.5 rounded text-xs font-medium"
                      style={{
                        backgroundColor:
                          contact.type === 'client'
                            ? 'rgba(16, 185, 129, 0.1)'
                            : contact.type === 'distributeur'
                            ? 'rgba(59, 130, 246, 0.1)'
                            : 'rgba(168, 85, 247, 0.1)',
                        color:
                          contact.type === 'client'
                            ? '#10B981'
                            : contact.type === 'distributeur'
                            ? '#3B82F6'
                            : '#A855F7',
                      }}
                    >
                      {CONTACT_TYPE_LABELS[contact.type as keyof typeof CONTACT_TYPE_LABELS]}
                    </span>
                    {!contact.read && <span className="w-2 h-2 rounded-full bg-primary ml-auto"></span>}
                  </div>
                  <p className="text-text-light text-sm">{contact.email}</p>
                  <p className="text-secondary font-medium mt-2">{contact.subject}</p>
                  <p className="text-text-light text-sm mt-1 line-clamp-2">{contact.message}</p>
                  <p className="text-xs text-text-light mt-2">
                    {new Date(contact.createdAt).toLocaleDateString('fr-CD')} à{' '}
                    {new Date(contact.createdAt).toLocaleTimeString('fr-CD', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
