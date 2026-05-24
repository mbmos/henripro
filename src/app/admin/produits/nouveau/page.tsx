'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { BRANDS_PROPRES, BRANDS_INTERNATIONALES } from '@/types';

export default function NewProductPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    category: 'marques_propres',
    brand: BRANDS_PROPRES[0],
    featured: false,
    image: '/images/placeholder.svg',
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          price: parseFloat(form.price),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Erreur lors de la création');
      } else {
        router.push('/admin/produits');
        router.refresh();
      }
    } catch {
      setError('Erreur réseau.');
    } finally {
      setLoading(false);
    }
  }

  const availableBrands =
    form.category === 'marques_propres' ? BRANDS_PROPRES : BRANDS_INTERNATIONALES;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-secondary">Ajouter un produit</h1>
        <p className="text-text-light mt-1">Remplissez le formulaire pour créer un nouveau produit</p>
      </div>

      <Card className="max-w-2xl">
        <div className="p-8">
          {error && (
            <div className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-sm text-danger">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Nom du produit"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="ex: Thé Africa's Choice"
              required
            />

            <Textarea
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description détaillée du produit..."
              rows={3}
              required
            />

            <Input
              label="Prix (FC)"
              name="price"
              type="number"
              min="0"
              step="100"
              value={form.price}
              onChange={handleChange}
              placeholder="2500"
              required
            />

            <Select
              label="Catégorie"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              <option value="marques_propres">Marques Propres</option>
              <option value="marques_internationales">Marques Internationales</option>
            </Select>

            <Select
              label="Marque"
              name="brand"
              value={form.brand}
              onChange={handleChange}
              required
            >
              {availableBrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </Select>

            <div className="flex items-center gap-3">
              <input
                id="featured"
                type="checkbox"
                name="featured"
                checked={form.featured}
                onChange={handleChange}
                className="w-4 h-4 rounded border-border cursor-pointer"
              />
              <label htmlFor="featured" className="text-sm font-medium text-text cursor-pointer">
                Marquer comme produit vedette
              </label>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" loading={loading} size="lg">
                Créer le produit
              </Button>
              <Link href="/admin/produits">
                <Button type="button" variant="outline" size="lg">
                  Annuler
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </Card>
    </div>
  );
}
