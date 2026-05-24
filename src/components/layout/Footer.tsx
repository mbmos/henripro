import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-dark text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Identité */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold font-heading"
                style={{ backgroundColor: 'var(--color-primary)' }}
              >
                B
              </div>
              <div>
                <p className="text-white font-bold font-heading text-lg">BELTEXCO</p>
                <p className="text-xs" style={{ color: 'var(--color-accent)' }}>Groupe Rawji</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              La plus grande société de distribution de produits de grande
              consommation en République Démocratique du Congo.
              Fondée en 1922.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4 font-heading">Navigation</h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: '/', label: 'Accueil' },
                { href: '/produits', label: 'Nos Produits' },
                { href: '/galerie', label: 'Galerie' },
                { href: '/a-propos', label: 'À Propos' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-smooth hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordonnées */}
          <div>
            <h3 className="text-white font-semibold mb-4 font-heading">Coordonnées</h3>
            <address className="text-sm not-italic space-y-3">
              <div className="flex gap-2">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>
                  Croisement des avenues du Bas-Congo et du Marché,<br />
                  Commune de la Gombe, Kinshasa, RDC
                </span>
              </div>
              <div className="flex gap-2">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>
                  +243 819 901 234<br />
                  +243 999 938 899
                </span>
              </div>
              <div className="flex gap-2">
                <svg className="w-4 h-4 mt-0.5 shrink-0 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@beltexco.com" className="hover:text-white transition-smooth">
                  info@beltexco.com
                </a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
          <p>© {year} BELTEXCO — Groupe Rawji. Tous droits réservés.</p>
          <Link
            href="/login"
            className="text-xs text-gray-600 hover:text-gray-400 transition-smooth"
          >
            Espace administration
          </Link>
        </div>
      </div>
    </footer>
  );
}
