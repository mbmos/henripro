# BELTEXCO — Plateforme Web

Plateforme web moderne de marketing et de commercialisation des produits BELTEXCO — Société du Groupe Rawji.

🌐 **Fondée en 1922** | 🏪 Plus grand distributeur FMCG en RDC | 🌍 Groupe Rawji

---

## 🚀 Quick Start

### 1️⃣ Prérequis

- **Node.js** 18+ et **npm**
- **Git**
- Compte **Supabase** gratuit avec un projet PostgreSQL
- Compte **GitHub**
- Compte **Vercel** (pour le déploiement)

### 2️⃣ Installation locale

```bash
# Cloner le repository
git clone https://github.com/YOUR_USERNAME/beltexco-platform.git
cd beltexco-platform

# Installer les dépendances
npm install

# Copier .env.example vers .env.local et remplir avec vos URLs Supabase
cp .env.example .env.local
nano .env.local
```

### 3️⃣ Configuration Supabase

1. Créer un projet sur [supabase.com](https://supabase.com)
2. Aller dans **Settings > Database > Connection string**
3. Copier :
   - **Transaction Pooler** (port 6543) → `DATABASE_URL`
   - **Direct connection** (port 5432) → `DIRECT_URL`
4. Copier le mot de passe PostgreSQL

### 4️⃣ Initialiser la base de données

```bash
# Créer les tables
npx prisma db push

# Seeder les données (admin + produits + exemple commandes/messages)
npx prisma db seed
```

### 5️⃣ Démarrer le serveur de développement

```bash
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

---

## 🔐 Authentification

**Espace Admin** : [http://localhost:3000/admin](http://localhost:3000/admin)

| Email | Mot de passe | 
|-------|--------------|
| `mbarukumosambyabando@gmail.com` | `Beltexco2026` |

---

## 📂 Structure du projet

```
beltexco/
├── prisma/
│   ├── schema.prisma       # Schéma DB (Product, Order, Contact, Admin)
│   └── seed.ts             # Script de seed
├── src/
│   ├── app/                # Pages Next.js (App Router)
│   │   ├── page.tsx        # Accueil
│   │   ├── produits/       # Catalogue
│   │   ├── galerie/        # Galerie d'images
│   │   ├── contact/        # Formulaire de contact
│   │   ├── a-propos/       # À Propos
│   │   ├── commande/       # Formulaire de commande
│   │   ├── admin/          # Dashboard admin
│   │   ├── login/          # Page de connexion
│   │   └── api/            # Routes API
│   ├── components/         # Composants React
│   │   ├── layout/         # Navbar, Footer, AdminSidebar
│   │   ├── ui/             # Button, Input, Badge, etc.
│   │   ├── products/       # ProductCard, ProductFilter
│   │   ├── forms/          # Forms
│   │   └── home/           # Sections homepage
│   ├── lib/                # Utilitaires
│   │   ├── auth.ts         # JWT, cookies
│   │   ├── prisma.ts       # Client Prisma
│   │   └── validations.ts  # Validations formulaires
│   ├── types/              # Types TypeScript
│   └── globals.css         # Thème TailwindCSS v4
├── public/images/          # Placeholder images
├── middleware.ts           # Protection routes /admin
├── package.json
├── tsconfig.json
├── next.config.js
└── postcss.config.js
```

---

## 🎨 Stack Technique

| Élément | Technologie |
|--------|------------|
| **Framework** | Next.js 15 (App Router) |
| **Langage** | TypeScript 5 |
| **Styling** | TailwindCSS v4 (CSS-first) |
| **ORM** | Prisma 5 |
| **Database** | PostgreSQL (Supabase) |
| **Auth** | JWT + HttpOnly Cookies |
| **Hashing** | bcryptjs |
| **Deployment** | Vercel + Supabase |

---

## 📄 Pages & Routes

### Public
- `/` — Accueil (héro, produits vedettes, catégories, CTA)
- `/produits` — Catalogue avec filtres (catégorie/marque)
- `/produits/[id]` — Détail produit
- `/commande/[productId]` — Formulaire de commande
- `/galerie` — Galerie d'images
- `/contact` — Formulaire de contact
- `/a-propos` — Historique, mission, vision, partenaires
- `/login` — Connexion admin

### Admin (protégé par JWT)
- `/admin` — Tableau de bord (stats, commandes récentes)
- `/admin/produits` — Liste des produits
- `/admin/produits/nouveau` — Ajouter un produit
- `/admin/produits/[id]/modifier` — Éditer un produit
- `/admin/commandes` — Gestion des commandes
- `/admin/messages` — Messages de contact

### API Routes
| Route | Méthode | Description | Auth |
|-------|---------|-------------|------|
| `/api/products` | GET | Liste produits (+ filtres) | Non |
| `/api/products` | POST | Créer produit | Oui |
| `/api/products/[id]` | GET | Détail produit | Non |
| `/api/products/[id]` | PUT | Modifier produit | Oui |
| `/api/products/[id]` | DELETE | Supprimer produit | Oui |
| `/api/orders` | GET | Liste commandes | Oui |
| `/api/orders` | POST | Créer commande | Non |
| `/api/orders` | PATCH | Changer statut | Oui |
| `/api/contacts` | GET | Liste messages | Oui |
| `/api/contacts` | POST | Envoyer message | Non |
| `/api/contacts` | PATCH | Marquer lu | Oui |
| `/api/auth/login` | POST | Connexion | Non |
| `/api/auth/logout` | POST | Déconnexion | Oui |

---

## 🌐 Déploiement sur Vercel

```bash
# 1. Créer repository GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/beltexco-platform.git
git push -u origin main

# 2. Aller sur https://vercel.com/import
# Sélectionner le repository GitHub

# 3. Ajouter les variables d'environnement
DATABASE_URL=... (Supabase Transaction Pooler)
DIRECT_URL=...   (Supabase Direct Connection)
JWT_SECRET=...   (Générer une clé sécurisée)

# 4. Déployer
# Vercel construit automatiquement et déploie
```

---

## 🧪 Vérification avant la soutenance

### Build & TypeScript
```bash
npm run build     # ❌ Pas d'erreurs
npx tsc --noEmit # ✅ Typage correct
```

### Tester les fonctionnalités
- [ ] Navigation sur toutes les pages (mobile + desktop)
- [ ] Commande → enregistrement en DB
- [ ] Contact → message enregistré
- [ ] Admin login → CRUD produits → commandes → messages
- [ ] Filtrage produits (catégorie/marque)
- [ ] Responsive (mobile, tablette, desktop)
- [ ] URL Vercel en ligne et fonctionnelle

### Base de données
- [ ] Supabase project actif
- [ ] Tables créées (`products`, `orders`, `contacts`, `admins`)
- [ ] Seed exécuté (12 produits, 1 admin, 3 commandes, 2 messages)

---

## 📱 Responsive Design

✅ **Mobile** (375px+) — Optimisé  
✅ **Tablette** (768px+) — Optimisé  
✅ **Desktop** (1024px+) — Optimisé  

Menu burger sur mobile, navigation inline sur desktop.

---

## 🎯 Thème & Couleurs

| Couleur | Code | Utilisation |
|---------|------|------------|
| **Primary** | #C41E3A | Boutons, accents, marque |
| **Secondary** | #1A1A2E | Textes, titres |
| **Accent** | #DAA520 | Highlights, badges |
| **Surface** | #FAFAFA | Fond clair |
| **Surface Dark** | #0F0F23 | Fond sombre (footer) |

**Typographie** : Playfair Display (titres) + Inter (corps)

---

## 🔒 Sécurité

- ✅ JWT signés avec `jose`
- ✅ Mots de passe hashés avec `bcryptjs`
- ✅ Cookies HttpOnly, Secure, SameSite
- ✅ Middleware pour protection `/admin/*`
- ✅ Validations côté serveur pour tous les formulaires
- ✅ Pas de secrets en client-side

---

## 📊 Modèle de données

### Product
```
id, name, description, price, image, category, brand, featured, createdAt, updatedAt
```

### Order
```
id, customerName, phone, address, productId, quantity, status, createdAt
```

### Contact
```
id, name, email, subject, type, message, read, createdAt
```

### Admin
```
id, email, password (hashed)
```

---

## ⚠️ Points importants

1. **Supabase Free Tier** : Les projets se mettent en veille après **7 jours d'inactivité**. Réactiver avant la soutenance.

2. **Images** : Les images de produits sont des placeholders SVG. Pour les vraies images, remplacer les URLs dans le seed.

3. **Vercel + Supabase** : Le free tier gratuit pour le déploiement. Pas de coûts cachés.

4. **Déploiement** : Push sur GitHub → Vercel déploie automatiquement (via GitHub Actions).

---

## 📖 Ressources

- [Next.js 15 Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Supabase Getting Started](https://supabase.com/docs/guides/getting-started)
- [TailwindCSS v4](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 📝 Convention Git

```bash
# Branches
main    ← Production (Vercel auto-deploy)
dev     ← Développement (optional)

# Commits
feat: ajout page contact
fix: bug filtrage produits
style: ajustement couleurs
docs: actualiser README
chore: mise à jour dépendances
```

---

## 🤝 Support

Pour toute question ou issue technique : 📧 `info@beltexco.com`

---

**BELTEXCO — Votre partenaire de confiance depuis 1922** ✨

Groupe Rawji | Kinshasa, RDC | 2025
