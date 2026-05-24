import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'BELTEXCO — Votre partenaire de confiance depuis 1922',
    template: '%s | BELTEXCO',
  },
  description:
    'BELTEXCO, la plus grande société de distribution de produits de grande consommation en République Démocratique du Congo. Groupe Rawji, fondée en 1922.',
  keywords: ['BELTEXCO', 'distribution', 'FMCG', 'Congo', 'RDC', 'Groupe Rawji', 'produits consommation'],
  authors: [{ name: 'BELTEXCO — Groupe Rawji' }],
  openGraph: {
    type: 'website',
    locale: 'fr_CD',
    siteName: 'BELTEXCO',
    title: 'BELTEXCO — Votre partenaire de confiance depuis 1922',
    description: 'La plus grande société de distribution FMCG en RDC.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex flex-col min-h-screen font-body bg-surface">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
