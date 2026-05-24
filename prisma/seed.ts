import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Démarrage du seed BELTEXCO...');

  // ─── Admin ────────────────────────────────────────────────────────────────
  const hashedPassword = await bcrypt.hash('Beltexco2026', 12);
  const admin = await prisma.admin.upsert({
    where: { email: 'mbarukumosambyabando@gmail.com' },
    update: {},
    create: {
      email: 'mbarukumosambyabando@gmail.com',
      password: hashedPassword,
    },
  });
  console.log(`✅ Admin créé : ${admin.email}`);

  // ─── Produits ─────────────────────────────────────────────────────────────
  const products = [
    // Marques Propres
    {
      name: "Thé Africa's Choice",
      description: "Thé noir de qualité supérieure, soigneusement sélectionné pour offrir une saveur riche et aromatique. Idéal pour bien commencer la journée.",
      price: 2500,
      image: '/images/africas-choice-the.svg',
      category: 'marques_propres',
      brand: "Africa's Choice",
      featured: true,
    },
    {
      name: "Café Africa's Choice",
      description: "Café soluble instantané aux arômes intenses. Un café d'exception issu des meilleures plantations, pour une pause café parfaite.",
      price: 3200,
      image: '/images/africas-choice-cafe.svg',
      category: 'marques_propres',
      brand: "Africa's Choice",
      featured: true,
    },
    {
      name: "Flocons d'Avoine Africa's Choice",
      description: "Flocons d'avoine complets pour un petit-déjeuner sain et énergisant. Riche en fibres, idéal pour toute la famille.",
      price: 2800,
      image: '/images/africas-choice-avoine.svg',
      category: 'marques_propres',
      brand: "Africa's Choice",
      featured: false,
    },
    {
      name: 'Corned Beef Texas',
      description: "Corned beef de haute qualité, préparé selon une recette traditionnelle. Une source de protéines pratique et délicieuse pour tous les repas.",
      price: 4500,
      image: '/images/texas-corned-beef.svg',
      category: 'marques_propres',
      brand: 'Texas',
      featured: true,
    },
    {
      name: 'Sardines Apollo',
      description: "Sardines fraîches conservées dans une huile végétale de qualité. Riche en oméga-3 et en protéines, parfait pour une alimentation équilibrée.",
      price: 1800,
      image: '/images/apollo-sardines.svg',
      category: 'marques_propres',
      brand: 'Apollo',
      featured: false,
    },
    {
      name: 'Sardines Diamond',
      description: "Sardines Diamond, la référence qualité-prix. Conservées dans une sauce tomate savoureuse, idéales pour les repas quotidiens.",
      price: 1600,
      image: '/images/diamond-sardines.svg',
      category: 'marques_propres',
      brand: 'Diamond',
      featured: false,
    },
    {
      name: 'Serviettes Hygiéniques Diva',
      description: "Serviettes hygiéniques Diva, confort et protection assurés. Ultra-absorbantes avec couche de surface douce pour une protection optimale.",
      price: 2200,
      image: '/images/diva-serviettes.svg',
      category: 'marques_propres',
      brand: 'Diva',
      featured: false,
    },
    {
      name: 'Allumettes Simba',
      description: "Allumettes Simba, fiables et de qualité. Allumettes de sécurité pour un usage quotidien en cuisine et à la maison.",
      price: 500,
      image: '/images/simba-allumettes.svg',
      category: 'marques_propres',
      brand: 'Simba',
      featured: false,
    },
    // Marques Internationales
    {
      name: 'Dentifrice Colgate',
      description: "Dentifrice Colgate Triple Action, protection complète contre les caries, le tartre et les bactéries. Pour des dents saines et un sourire éclatant.",
      price: 3500,
      image: '/images/colgate-dentifrice.svg',
      category: 'marques_internationales',
      brand: 'Colgate-Palmolive',
      featured: true,
    },
    {
      name: 'Baygon Insecticide',
      description: "Insecticide Baygon, efficace contre les moustiques, cafards et autres insectes nuisibles. Protection longue durée pour votre foyer.",
      price: 4200,
      image: '/images/baygon-insecticide.svg',
      category: 'marques_internationales',
      brand: 'SC Johnson',
      featured: false,
    },
    {
      name: 'Blédina Nutrition Infantile',
      description: "Alimentation infantile Blédina, spécialement formulée pour les bébés. Préparations équilibrées riches en nutriments essentiels pour la croissance.",
      price: 6500,
      image: '/images/bledina.svg',
      category: 'marques_internationales',
      brand: 'Danone',
      featured: true,
    },
    {
      name: 'La Vache qui Rit',
      description: "Fromage fondu La Vache qui Rit, doux et crémeux. Idéal pour les tartines, les recettes et les en-cas. Apprécié par petits et grands.",
      price: 3800,
      image: '/images/vache-qui-rit.svg',
      category: 'marques_internationales',
      brand: 'Fromageries Bel',
      featured: true,
    },
    {
      name: 'Savon Palmolive',
      description: "Savon Palmolive aux extraits naturels, doux pour la peau. Formule enrichie en extraits d'olive pour une peau douce et hydratée.",
      price: 1200,
      image: '/images/palmolive-savon.svg',
      category: 'marques_internationales',
      brand: 'Colgate-Palmolive',
      featured: false,
    },
    {
      name: 'Glade Désodorisant',
      description: "Désodorisant Glade, fraîcheur longue durée pour votre intérieur. Diffuse un parfum agréable qui neutralise les mauvaises odeurs.",
      price: 3900,
      image: '/images/glade.svg',
      category: 'marques_internationales',
      brand: 'SC Johnson',
      featured: false,
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.name.toLowerCase().replace(/[^a-z0-9]/g, '-') },
      update: {},
      create: product,
    });
  }
  console.log(`✅ ${products.length} produits créés`);

  // Récupérer les produits créés pour les commandes
  const allProducts = await prisma.product.findMany({ take: 3 });

  // ─── Commandes exemple ────────────────────────────────────────────────────
  if (allProducts.length >= 3) {
    const orders = [
      {
        customerName: 'Jean-Baptiste Mukendi',
        phone: '+243 812 345 678',
        address: 'Avenue Kasa-Vubu, N°12, Commune de Kalamu, Kinshasa',
        productId: allProducts[0].id,
        quantity: 5,
        status: 'confirmee',
      },
      {
        customerName: 'Marie-Claire Kabila',
        phone: '+243 998 765 432',
        address: 'Quartier Matonge, Avenue Bokasa, Commune de Kalamu, Kinshasa',
        productId: allProducts[1].id,
        quantity: 2,
        status: 'en_attente',
      },
      {
        customerName: 'Pierre Tshombe',
        phone: '+243 851 234 567',
        address: 'Boulevard du 30 Juin, Commune de la Gombe, Kinshasa',
        productId: allProducts[2].id,
        quantity: 10,
        status: 'livree',
      },
    ];

    for (const order of orders) {
      await prisma.order.create({ data: order });
    }
    console.log('✅ 3 commandes exemple créées');
  }

  // ─── Messages de contact exemple ─────────────────────────────────────────
  await prisma.contact.createMany({
    data: [
      {
        name: 'Société Makasi Distribution',
        email: 'contact@makasi-distribution.cd',
        subject: 'Partenariat de distribution — Province du Kasaï',
        type: 'distributeur',
        message: 'Bonjour, nous sommes une société de distribution basée à Kananga. Nous souhaitons devenir distributeur agréé des produits BELTEXCO dans la province du Kasaï. Pourriez-vous nous communiquer vos conditions de partenariat ?',
        read: false,
      },
      {
        name: 'Antoine Lukusa',
        email: 'antoine.lukusa@gmail.com',
        subject: 'Disponibilité des produits Africa\'s Choice',
        type: 'client',
        message: 'Bonjour, je suis gérant d\'un supermarché à Lubumbashi. Je souhaiterais savoir comment passer une commande en gros pour les produits Africa\'s Choice, notamment le thé et le café. Merci de me recontacter.',
        read: true,
      },
    ],
  });
  console.log('✅ 2 messages de contact créés');

  console.log('\n🎉 Seed terminé avec succès !');
  console.log('─────────────────────────────────────');
  console.log(`📧 Admin : mbarukumosambyabando@gmail.com`);
  console.log(`🔑 Mot de passe : Beltexco2026`);
  console.log('─────────────────────────────────────');
}

main()
  .catch((e) => {
    console.error('❌ Erreur seed :', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
