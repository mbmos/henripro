import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function CategoriesPreview() {
  const categories = [
    {
      id: 'marques_propres',
      title: 'Marques Propres',
      description: "Nos marques exclusives développées pour répondre aux besoins des consommateurs congolais : Africa's Choice, Texas, Apollo, Diamond, Diva, Simba.",
      brands: ["Africa's Choice", 'Texas', 'Apollo', 'Diamond', 'Diva', 'Simba'],
      color: 'var(--color-primary)',
      icon: '⭐',
    },
    {
      id: 'marques_internationales',
      title: 'Marques Internationales',
      description: "Distributeur exclusif de grandes marques mondiales en RDC : Colgate, Baygon, Blédina, La Vache qui Rit, Palmolive, et bien d'autres.",
      brands: ['Colgate-Palmolive', 'SC Johnson', 'Danone', 'Fromageries Bel'],
      color: 'var(--color-secondary)',
      icon: '🌍',
    },
  ];

  return (
    <section className="py-20 bg-surface-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary mb-4">
            Nos Catégories
          </h2>
          <p className="text-text-light max-w-xl mx-auto">
            Marques propres exclusives et grandes marques internationales — une offre complète pour chaque foyer.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="bg-white rounded-2xl p-8 border border-border shadow-card hover:shadow-card-hover transition-smooth"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-5"
                style={{ backgroundColor: `${cat.color}15` }}
              >
                {cat.icon}
              </div>
              <h3 className="font-heading text-xl font-bold text-secondary mb-3">{cat.title}</h3>
              <p className="text-text-light text-sm leading-relaxed mb-5">{cat.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {cat.brands.map((brand) => (
                  <span
                    key={brand}
                    className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ backgroundColor: `${cat.color}12`, color: cat.color }}
                  >
                    {brand}
                  </span>
                ))}
              </div>
              <Link href={`/produits?category=${cat.id}`}>
                <Button variant="outline" size="sm">
                  Voir les produits →
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyBeltexco() {
  const reasons = [
    {
      icon: '📦',
      title: 'Réseau national',
      desc: 'Couverture logistique de toutes les 26 provinces de la RDC.',
    },
    {
      icon: '🏅',
      title: 'Qualité garantie',
      desc: 'Des produits rigoureusement sélectionnés répondant aux normes internationales.',
    },
    {
      icon: '🤝',
      title: 'Partenaires reconnus',
      desc: 'Distributeur exclusif de Colgate-Palmolive, SC Johnson, Danone et bien d\'autres.',
    },
    {
      icon: '🕰️',
      title: 'Plus de 100 ans',
      desc: 'Une histoire de confiance depuis 1922, au service des Congolais.',
    },
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-secondary mb-4">
            Pourquoi choisir BELTEXCO ?
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r) => (
            <div key={r.title} className="text-center p-6 rounded-2xl bg-surface-alt">
              <div className="text-4xl mb-4">{r.icon}</div>
              <h3 className="font-heading font-semibold text-secondary mb-2">{r.title}</h3>
              <p className="text-sm text-text-light">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section
      className="py-20 text-center text-inverted"
      style={{ background: 'linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-secondary) 100%)' }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">
          Prêt à commander ?
        </h2>
        <p className="text-gray-300 mb-8 text-lg">
          Parcourez notre catalogue et passez votre commande directement en ligne.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/produits">
            <Button
              size="lg"
              className="font-semibold"
              style={{ backgroundColor: 'var(--color-accent)', color: 'var(--color-secondary)' }}
            >
              Voir tous les produits
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10">
              Parler à un conseiller
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
