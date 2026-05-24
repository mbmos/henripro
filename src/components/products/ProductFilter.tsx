'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { BRANDS_PROPRES, BRANDS_INTERNATIONALES } from '@/types';

export default function ProductFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const category = searchParams.get('category') ?? '';
  const brand = searchParams.get('brand') ?? '';

  function updateParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    // Reset brand when switching category
    if (key === 'category') params.delete('brand');
    router.push(`/produits?${params.toString()}`);
  }

  function reset() {
    router.push('/produits');
  }

  const brands = category === 'marques_propres'
    ? BRANDS_PROPRES
    : category === 'marques_internationales'
    ? BRANDS_INTERNATIONALES
    : [...BRANDS_PROPRES, ...BRANDS_INTERNATIONALES];

  return (
    <aside className="flex flex-col gap-6">
      {/* Catégorie */}
      <div>
        <h3 className="text-sm font-semibold text-text mb-3 uppercase tracking-wide">Catégorie</h3>
        <div className="flex flex-col gap-1">
          {[
            { value: '', label: 'Tous les produits' },
            { value: 'marques_propres', label: 'Marques Propres' },
            { value: 'marques_internationales', label: 'Marques Internationales' },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => updateParam('category', opt.value)}
              className={`text-left px-3 py-2 rounded-lg text-sm transition-smooth ${
                category === opt.value
                  ? 'bg-primary text-white font-medium'
                  : 'text-text-light hover:bg-surface-alt hover:text-text'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Marque */}
      <div>
        <h3 className="text-sm font-semibold text-text mb-3 uppercase tracking-wide">Marque</h3>
        <div className="flex flex-col gap-1">
          <button
            onClick={() => updateParam('brand', '')}
            className={`text-left px-3 py-2 rounded-lg text-sm transition-smooth ${
              !brand ? 'bg-primary text-white font-medium' : 'text-text-light hover:bg-surface-alt hover:text-text'
            }`}
          >
            Toutes les marques
          </button>
          {brands.map((b) => (
            <button
              key={b}
              onClick={() => updateParam('brand', b)}
              className={`text-left px-3 py-2 rounded-lg text-sm transition-smooth ${
                brand === b
                  ? 'bg-primary text-white font-medium'
                  : 'text-text-light hover:bg-surface-alt hover:text-text'
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {(category || brand) && (
        <button
          onClick={reset}
          className="flex items-center gap-2 text-sm text-danger hover:underline"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Réinitialiser les filtres
        </button>
      )}
    </aside>
  );
}
