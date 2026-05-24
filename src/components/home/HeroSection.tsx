import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function HeroSection() {
  return (
    <section
      className="relative overflow-hidden min-h-[85vh] flex items-center"
      style={{ background: 'linear-gradient(135deg, var(--color-secondary) 0%, var(--color-surface-dark) 60%, #2d0a14 100%)' }}
    >
      {/* Decorative circles */}
      <div
        className="absolute top-[-80px] right-[-80px] w-96 h-96 rounded-full opacity-10"
        style={{ background: 'var(--color-primary)' }}
      />
      <div
        className="absolute bottom-[-60px] left-[-60px] w-72 h-72 rounded-full opacity-10"
        style={{ background: 'var(--color-accent)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text content */}
        <div className="text-inverted">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-6"
            style={{ backgroundColor: 'rgba(218,165,32,0.15)', color: 'var(--color-accent)' }}
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Fondée en 1922 — Groupe Rawji
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Votre partenaire
            <span style={{ color: 'var(--color-accent)' }}> de confiance</span>
            <br />depuis 1922
          </h1>

          <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-lg">
            La plus grande société de distribution de produits de grande consommation
            en République Démocratique du Congo. Des marques de qualité, accessibles à tous.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="/produits">
              <Button size="lg" className="font-semibold">
                Découvrir nos produits
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 hover:border-white">
                Nous contacter
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: '100+', label: "Années d'expérience", icon: '🏛️' },
            { value: '1er', label: 'Distributeur FMCG en RDC', icon: '🏆' },
            { value: '26', label: 'Provinces couvertes', icon: '🗺️' },
            { value: '5+', label: 'Partenaires internationaux', icon: '🌍' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl p-6 text-center"
              style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-2xl font-bold font-heading" style={{ color: 'var(--color-accent)' }}>
                {stat.value}
              </div>
              <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L1440 60L1440 30C1200 0 960 60 720 30C480 0 240 60 0 30L0 60Z" fill="#FAFAFA" />
        </svg>
      </div>
    </section>
  );
}
