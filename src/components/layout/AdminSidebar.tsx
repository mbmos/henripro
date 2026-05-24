'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';

const ADMIN_LINKS = [
  { href: '/admin', label: 'Tableau de bord', icon: '📊' },
  { href: '/admin/produits', label: 'Produits', icon: '📦' },
  { href: '/admin/commandes', label: 'Commandes', icon: '🛒' },
  { href: '/admin/messages', label: 'Messages', icon: '💬' },
];

export default function AdminSidebar({ email }: { email: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(true);

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/login');
    router.refresh();
  }

  return (
    <aside
      className={`${
        open ? 'w-64' : 'w-20'
      } bg-secondary text-gray-300 transition-all duration-300 flex flex-col border-r border-white/10`}
    >
      {/* Header */}
      <div className="p-4 border-b border-white/10">
        <div className="flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold font-heading bg-primary">
              B
            </div>
            {open && <span className="font-bold font-heading text-white">BELTEXCO</span>}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="p-1 hover:bg-white/10 rounded-lg transition-smooth"
          >
            {open ? '◀' : '▶'}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {ADMIN_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-smooth ${
                active
                  ? 'bg-primary text-white font-medium'
                  : 'hover:bg-white/10 text-gray-300'
              }`}
            >
              <span className="text-base">{link.icon}</span>
              {open && <span>{link.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-white/10 space-y-3">
        {open && (
          <div className="text-xs">
            <p className="text-gray-500">Connecté en tant que</p>
            <p className="text-white font-medium truncate">{email}</p>
          </div>
        )}
        <Button
          onClick={handleLogout}
          variant="ghost"
          size="sm"
          className="w-full text-red-400 hover:bg-red-500/10 text-xs"
        >
          {open ? 'Se déconnecter' : '↪'}
        </Button>
      </div>
    </aside>
  );
}
