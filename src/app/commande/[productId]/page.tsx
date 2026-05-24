'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/Card';
import type { Product } from '@/types';

export default function CommandePage() {
  const { productId } = useParams<{ productId: string }>();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    address: '',
    quantity: '1',
  });

  useEffect(() => {
    fetch(`/api/products/${productId}`)
      .then((r) => r.json())
      .then((data) => { setProduct(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [productId]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, productId, quantity: parseInt(form.quantity) }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Erreur lors de la commande');
      } else {
        setSuccess(true);
      }
    } catch {
      setError('Erreur réseau. Veuillez réessayer.');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <div className="py-32 flex justify-center"><LoadingSpinner /></div>;
  }

  if (!product) {
    return (
      <div className="py-32 text-center">
        <p className="text-text-light">Produit introuvable.</p>
        <Link href="/produits" className="text-primary hover:underline text-sm mt-2 block">← Retour</Link>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-surface-alt flex items-center justify-center px-4">
        <div className="bg-white rounded-2xl shadow-card p-10 max-w-md text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="font-heading text-2xl font-bold text-secondary mb-3">Commande envoyée !</h2>
          <p className="text-text-light mb-6">
            Votre commande pour <strong>{product.name}</strong> a bien été reçue.
            Notre équipe vous contactera au <strong>{form.phone}</strong> pour confirmer.
          </p>
          <div className="flex flex-col gap-3">
            <Button onClick={() => router.push('/produits')}>Continuer mes achats</Button>
            <Button variant="ghost" onClick={() => router.push('/')}>Retour à l'accueil</Button>
          </div>
        </div>
      </div>
    );
  }

  const total = product.price * parseInt(form.quantity || '1');

  return (
    <div className="bg-surface min-h-screen py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="text-sm text-text-light mb-8 flex items-center gap-2">
          <Link href="/produits" className="hover:text-primary">Produits</Link>
          <span>/</span>
          <Link href={`/produits/${productId}`} className="hover:text-primary">{product.name}</Link>
          <span>/</span>
          <span className="text-text">Commander</span>
        </nav>

        <h1 className="font-heading text-2xl sm:text-3xl font-bold text-secondary mb-8">
          Passer une commande
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {/* Formulaire */}
          <div className="md:col-span-3">
            <div className="bg-white rounded-2xl p-6 border border-border shadow-card">
              <h2 className="font-semibold text-secondary mb-5">Vos informations</h2>
              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-danger">{error}</div>
              )}
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  label="Nom complet"
                  name="customerName"
                  value={form.customerName}
                  onChange={handleChange}
                  placeholder="Jean Mukendi"
                  required
                />
                <Input
                  label="Numéro de téléphone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+243 8XX XXX XXX"
                  required
                />
                <Input
                  label="Adresse de livraison"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Commune, avenue, numéro..."
                  required
                />
                <Input
                  label="Quantité"
                  name="quantity"
                  type="number"
                  min="1"
                  max="1000"
                  value={form.quantity}
                  onChange={handleChange}
                  required
                />
                <Button type="submit" loading={submitting} size="lg" className="w-full mt-2">
                  Confirmer la commande
                </Button>
              </form>
            </div>
          </div>

          {/* Récapitulatif */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl p-6 border border-border shadow-card sticky top-24">
              <h2 className="font-semibold text-secondary mb-4">Récapitulatif</h2>
              <div className="relative h-28 bg-surface-alt rounded-xl mb-4 overflow-hidden">
                <Image src={product.image} alt={product.name} fill className="object-contain p-3" />
              </div>
              <p className="font-medium text-secondary text-sm mb-1">{product.name}</p>
              <p className="text-xs text-text-light mb-4">{product.brand}</p>
              <div className="space-y-2 text-sm border-t border-border pt-4">
                <div className="flex justify-between">
                  <span className="text-text-light">Prix unitaire</span>
                  <span>{product.price.toLocaleString('fr-CD')} FC</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-light">Quantité</span>
                  <span>{form.quantity || 1}</span>
                </div>
                <div className="flex justify-between font-bold text-base border-t border-border pt-2 mt-2">
                  <span>Total</span>
                  <span className="text-primary">{total.toLocaleString('fr-CD')} FC</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
