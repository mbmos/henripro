'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Input, Textarea, Select } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card, LoadingSpinner } from '@/components/ui/Card';
import { BRANDS_PROPRES, BRANDS_INTERNATIONALES } from '@/types';
import type { Product } from '@/types';

export default function EditProductPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    category: 'marques_propres',
    brand: BRANDS_PROPRES[0],
    featured: false,
  });

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setProduct(data);
        setForm({
          name: data.name,
          description: data.description,
          price: data.price.toString(),
          category: data.category,
          brand: data.brand,
          featured: data.featured,
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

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
    setSubmitting(true);

    try {
      const res = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          price: parseFloat(form.price),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? 'Erreur lors de la modification');
      } else {
        router.push('/admin/produits');
        router.refresh();
      }
    } catch {
      setError('Erreur réseau.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (!res.ok) setError('Erreur lors de la suppression');
      else {
        router.push('/admin/produits');
        router.refresh();
      }
    } catch {
      setError('Erreur réseau.');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-12">
        <p className="text-text-light">Produit introuvable.</p>
      </div>
    );
  }

  const availableBrands =
    form.category === 'marques_propres' ? BRANDS_PROPRES : BRANDS_INTERNATIONALES;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-secondary">Modifier le produit</h1>
        <p className="text-text-light mt-1">{product.name}</p>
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
              required
            />

            <Textarea
              label="Description"
              name="description"
              value={form.description}
              onChange={handleChange}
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
              <Button type="submit" loading={submitting} size="lg">
                Enregistrer les modifications
              </Button>
              <Button
                type="button"
                variant="danger"
                loading={submitting}
                onClick={handleDelete}
                size="lg"
              >
                Supprimer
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
