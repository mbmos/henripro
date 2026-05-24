import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'À Propos',
  description: 'Découvrez l\'histoire de BELTEXCO, société du Groupe Rawji, fondée en 1922.',
};

export default function AProposPage() {
  return (
    <div className="bg-surface min-h-screen">
      {/* Header */}
      <div
        className="py-20 text-inverted"
        style={{ background: 'linear-gradient(135deg, var(--color-secondary), var(--color-surface-dark))' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent text-sm font-medium mb-3">Depuis 1922</p>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold mb-4">Notre Histoire</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Plus d'un siècle d'engagement au service des consommateurs de la République Démocratique du Congo.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Timeline */}
        <section>
          <h2 className="font-heading text-2xl font-bold text-secondary mb-8 text-center">Chronologie</h2>
          <div className="relative border-l-2 border-primary ml-4 space-y-8">
            {[
              { year: '1922', text: 'Fondation de BELTEXCO, établissant les premières bases de la distribution de produits de grande consommation au Congo.' },
              { year: '1966', text: 'Acquisition par la famille Rawji, marquant le début d\'une nouvelle ère de développement et d\'expansion nationale.' },
              { year: "Aujourd'hui", text: 'BELTEXCO s\'impose comme la plus grande société de distribution FMCG en RDC, avec un réseau couvrant toutes les 26 provinces.' },
            ].map((item) => (
              <div key={item.year} className="relative pl-8">
                <div
                  className="absolute -left-3 w-5 h-5 rounded-full border-2 border-white"
                  style={{ backgroundColor: 'var(--color-primary)' }}
                />
                <p className="font-heading font-bold text-primary text-lg">{item.year}</p>
                <p className="text-text-light mt-1 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Mission / Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="rounded-2xl p-8"
            style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))' }}
          >
            <p className="text-4xl mb-4">🎯</p>
            <h3 className="font-heading text-xl font-bold text-white mb-3">Notre Mission</h3>
            <p className="text-red-100 leading-relaxed">
              Distribuer des produits de qualité, accessibles à tous les Congolais, en garantissant
              disponibilité, fraîcheur et variété sur l'ensemble du territoire national.
            </p>
          </div>
          <div
            className="rounded-2xl p-8"
            style={{ background: 'linear-gradient(135deg, var(--color-secondary), var(--color-secondary-light))' }}
          >
            <p className="text-4xl mb-4">🌟</p>
            <h3 className="font-heading text-xl font-bold text-white mb-3">Notre Vision</h3>
            <p className="text-blue-100 leading-relaxed">
              Être le leader incontesté de la distribution FMCG en RDC, en restant le partenaire
              privilégié des marques internationales et le champion des marques locales.
            </p>
          </div>
        </section>

        {/* Valeurs */}
        <section>
          <h2 className="font-heading text-2xl font-bold text-secondary mb-8 text-center">Nos Valeurs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: '🏅', title: 'Qualité', desc: 'Des produits rigoureusement sélectionnés pour répondre aux attentes des consommateurs.' },
              { icon: '🤝', title: 'Proximité', desc: 'Un réseau logistique présent dans chaque province pour rapprocher les produits des foyers.' },
              { icon: '💡', title: 'Innovation', desc: 'L\'amélioration continue de nos processus pour offrir un service toujours meilleur.' },
              { icon: '❤️', title: 'Engagement social', desc: 'Une contribution active au développement économique de la RDC et au bien-être des communautés.' },
            ].map((val) => (
              <div key={val.title} className="bg-white border border-border rounded-2xl p-6 text-center shadow-card">
                <p className="text-3xl mb-3">{val.icon}</p>
                <h3 className="font-heading font-semibold text-secondary mb-2">{val.title}</h3>
                <p className="text-sm text-text-light leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Partenaires */}
        <section>
          <h2 className="font-heading text-2xl font-bold text-secondary mb-8 text-center">
            Nos Partenaires Internationaux
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: 'Colgate-Palmolive', products: 'Colgate, Palmolive, Protex' },
              { name: 'SC Johnson', products: 'Baygon, Glade, Mr Propre' },
              { name: 'Danone', products: 'Blédina, Nursie, Bledilait' },
              { name: 'Johnson & Johnson', products: 'Produits bébés' },
              { name: 'Fromageries Bel', products: 'La Vache qui Rit' },
            ].map((p) => (
              <div key={p.name} className="bg-surface-alt rounded-xl p-4 text-center border border-border hover:border-primary transition-smooth">
                <p className="font-semibold text-secondary text-sm">{p.name}</p>
                <p className="text-xs text-text-light mt-1">{p.products}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Groupe Rawji */}
        <section className="bg-surface-alt rounded-2xl p-8 border border-border text-center">
          <p className="text-accent font-medium text-sm mb-2">Membre du</p>
          <h2 className="font-heading text-2xl font-bold text-secondary mb-4">Groupe Rawji</h2>
          <p className="text-text-light max-w-2xl mx-auto leading-relaxed">
            BELTEXCO fait partie du Groupe Rawji, l'un des groupes d'affaires les plus importants de la
            République Démocratique du Congo, présent dans de nombreux secteurs de l'économie nationale
            depuis plusieurs décennies.
          </p>
        </section>
      </div>
    </div>
  );
}
