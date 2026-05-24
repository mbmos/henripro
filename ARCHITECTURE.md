# 📊 Architecture et flux - BELTEXCO

## 🏗️ Architecture globale

```
┌──────────────────────────────────────────────────────────────┐
│                    UTILISATEUR FINAL                          │
│              (Web Browser - http://localhost:3000)           │
└────────────────────────────┬─────────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │   NEXT.JS       │
                    │  (Frontend +    │
                    │   Backend API)  │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
    ┌───▼────┐        ┌─────▼──────┐       ┌─────▼────┐
    │ GitHub │        │ Supabase   │       │ Vercel   │
    │ (Code) │        │(PostgreSQL)│       │(Hosting) │
    └────────┘        └────────────┘       └──────────┘
```

---

## 🔄 Workflow de développement

```
┌─────────────────────────────────────────────────────────────┐
│  DÉVELOPPEMENT LOCAL                                        │
│  (Votre ordinateur)                                        │
│                                                             │
│  npm run dev → http://localhost:3000                       │
│  Connecté à: DATABASE_URL (local Supabase)                │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  │ git add, git commit
                  │ git push origin main
                  │
          ┌───────▼────────┐
          │  GITHUB        │
          │  (Repository)  │
          └───────┬────────┘
                  │
          Webhook/Auto-detection
                  │
          ┌───────▼─────────┐
          │  VERCEL BUILD   │
          │  (npm run build)│
          └───────┬─────────┘
                  │
          ┌───────▼──────────────────┐
          │  VERCEL PRODUCTION       │
          │  https://app.vercel.app  │
          │  Connecté à: DATABASE_URL│
          │  (Production Supabase)   │
          └──────────────────────────┘
```

---

## 🗄️ Structure base de données

```
SUPABASE (PostgreSQL)
│
├── users
│   ├── id (UUID)
│   ├── email
│   ├── password_hash
│   └── created_at
│
├── products
│   ├── id (UUID)
│   ├── name
│   ├── description
│   ├── price
│   ├── image_url
│   └── created_at
│
├── orders
│   ├── id (UUID)
│   ├── user_id (FK → users)
│   ├── product_id (FK → products)
│   ├── quantity
│   ├── status
│   └── created_at
│
└── contacts
    ├── id (UUID)
    ├── name
    ├── email
    ├── message
    └── created_at
```

---

## 📁 Structure fichiers

```
beltexco/
│
├── 📁 src/
│   ├── 📁 app/                    # Pages (Next.js App Router)
│   │   ├── page.tsx               # Accueil
│   │   ├── layout.tsx             # Layout principal
│   │   │
│   │   ├── 📁 api/                # Routes API
│   │   │   ├── 📁 auth/           # Authentification
│   │   │   ├── 📁 products/       # Produits
│   │   │   ├── 📁 orders/         # Commandes
│   │   │   └── 📁 contacts/       # Messages
│   │   │
│   │   ├── 📁 admin/              # Pages admin
│   │   ├── 📁 produits/           # Catalogue
│   │   ├── 📁 commande/           # Commandes client
│   │   ├── 📁 contact/            # Formulaire contact
│   │   └── 📁 login/              # Connexion
│   │
│   ├── 📁 components/             # Composants réutilisables
│   │   ├── 📁 layout/             # Navigation, Footer
│   │   ├── 📁 products/           # Cards, Filters
│   │   ├── 📁 forms/              # Formulaires
│   │   ├── 📁 home/               # Hero, CTA
│   │   └── 📁 ui/                 # Boutons, Badges
│   │
│   ├── 📁 lib/                    # Utilitaires
│   │   ├── auth.ts                # Logique authentification
│   │   ├── prisma.ts              # Client Prisma
│   │   └── validations.ts         # Schémas Zod
│   │
│   └── 📁 types/
│       └── index.ts               # Types TypeScript
│
├── 📁 prisma/
│   ├── schema.prisma              # Schéma de la BD
│   └── seed.ts                    # Données initiales
│
├── 📁 public/
│   └── 📁 images/                 # Assets
│
├── 📄 .env.local                  # ⚠️ Variables d'env (JAMAIS sur Git)
├── 📄 .gitignore                  # Fichiers ignorés
├── 📄 package.json                # Dépendances
├── 📄 tsconfig.json               # Config TypeScript
├── 📄 next.config.js              # Config Next.js
│
└── 📁 Documentation/
    ├── 📄 CHECKLIST.md            # START HERE!
    ├── 📄 QUICK_COMMANDS.md       # Commandes rapides
    ├── 📄 GITHUB_VERCEL_SETUP.md  # Setup GitHub/Vercel
    ├── 📄 SUPABASE_SETUP.md       # Setup Supabase
    ├── 📄 DEPLOYMENT.md           # Déploiement
    └── 📄 ROADMAP.md              # Feuille de route
```

---

## 🔐 Flux d'authentification

```
┌──────────────────┐
│  LOGIN PAGE      │
└────────┬─────────┘
         │
         │ POST /api/auth/login
         │ (email, password)
         │
    ┌────▼─────────┐
    │  BCRYPTJS    │
    │ (Hash check) │
    └────┬─────────┘
         │
         ├─ ❌ Invalid
         │   → Error response
         │
         └─ ✅ Valid
            │
            └─ Generate JWT
               │
               ├─ Sign with JWT_SECRET
               │
               └─ Set cookie / localStorage
                  │
                  └─ Redirect dashboard
```

---

## 🚀 Pipeline de déploiement Vercel

```
┌─────────────────────────────────────────────────────────┐
│  1. You push to GitHub (git push origin main)          │
└──────────────────────┬──────────────────────────────────┘
                       │
         ┌─────────────▼──────────────┐
         │  2. GitHub Webhook         │
         │     (Automatic trigger)    │
         └──────────┬─────────────────┘
                    │
        ┌───────────▼────────────┐
        │  3. Vercel starts       │
        │     build process       │
        │     (npm run build)     │
        └───────────┬────────────┘
                    │
         ┌──────────▼───────────┐
         │  4. Install deps     │
         │  5. Build            │
         │  6. Test             │
         │  (all with env vars) │
         └──────────┬───────────┘
                    │
          ┌─────────▼──────────┐
          │ Build succeeds ✅  │
          └─────────┬──────────┘
                    │
         ┌──────────▼──────────────┐
         │  7. Deploy to CDN       │
         │  (Global distribution)  │
         └──────────┬──────────────┘
                    │
         ┌──────────▼──────────────┐
         │  8. Live! 🎉           │
         │ https://app.vercel.app │
         └─────────────────────────┘
```

---

## 🔄 Flux de requête (Next.js)

```
UTILISATEUR
    │
    └─> Visite http://localhost:3000
        │
        ├─> next/image: Récupère composants React
        │
        ├─> SSR: Render sur serveur
        │   │
        │   ├─> Fetch data (Prisma)
        │   │   │
        │   │   └─> Supabase PostgreSQL
        │   │
        │   └─> Return HTML
        │
        └─> Send to browser
            │
            ├─> Hydrate React
            │   (Rendre interactive)
            │
            └─> User sees page + interact
                │
                └─> Client-side JS
                    (onClick, forms, etc)
                    │
                    └─> API routes
                        (/api/...)
                        │
                        └─> Supabase
```

---

## 📊 Environnements

```
┌─────────────────────────────────────────────────────────┐
│  DÉVELOPPEMENT (LOCAL)                                  │
│  npm run dev                                           │
│  http://localhost:3000                                │
│  DATABASE_URL: Supabase dev                           │
│  NODE_ENV: development                                │
│  JWT_SECRET: Cualquier valor (no importa)             │
└─────────────────────────────────────────────────────────┘
                         │
                         │ git push
                         │
┌─────────────────────────────────────────────────────────┐
│  PRODUCTION (VERCEL)                                    │
│  https://app.vercel.app                               │
│  DATABASE_URL: Supabase prod                          │
│  NODE_ENV: production                                  │
│  JWT_SECRET: Clé complexe et unique                   │
└─────────────────────────────────────────────────────────┘
```

---

## 🔌 Connexions entre services

```
┌─────────────────────┐
│   NEXT.JS APP       │
│  (Frontend + API)   │
└──────────┬──────────┘
           │
   ┌───────┴───────┐
   │               │
   │               │ HTTP API Calls
   │               │
   │          ┌────▼─────────────┐
   │          │  SUPABASE        │
   │          │  - REST API      │
   │          │  - PostgreSQL DB │
   │          │  - Auth          │
   │          └──────────────────┘
   │
   │ Prisma ORM
   │ (Abstraction layer)
```

---

## 🎯 Points d'entrée

```
┌──────────────────────────────────────────────┐
│           UTILISATEUR VISITE APP             │
└────────────────┬─────────────────────────────┘
                 │
        ┌────────▼────────┐
        │  ENTRY POINTS   │
        └────────┬────────┘
                 │
    ┌────────────┼────────────┐
    │            │            │
    ▼            ▼            ▼
   GET /     GET /products  GET /admin
   (Home)    (Catalog)    (Dashboard)
```

---

## ⚡ Performance flow

```
USER REQUEST
    │
    ├─> ISR (Incremental Static Regeneration)
    │   Caches pages statiques
    │
    ├─> Dynamic content
    │   Prisma → Supabase (cached)
    │
    ├─> API routes
    │   Next.js serverless
    │
    └─> CDN (Vercel Edge)
        Global distribution
```

---

## 🔒 Sécurité layers

```
┌─ Utilisateur ─────────────────────────┐
│                                       │
├─ HTTPS (chiffrement en transit)       │
│  (géré par Vercel/Supabase)          │
│                                       │
├─ CORS (Supabase)                      │
│  Vérifie domaine                     │
│                                       │
├─ JWT (Authentication)                 │
│  Signé avec JWT_SECRET               │
│  Expiré après durée                  │
│                                       │
├─ Row Level Security (RLS)             │
│  Supabase: Each user sees own data   │
│                                       │
├─ .env.local (Secrets)                 │
│  Jamais sur GitHub                   │
│  Stockés dans Vercel secrets         │
│                                       │
└─ Database (PostgreSQL)                │
   - Hashed passwords (bcryptjs)
   - Prepared statements
   - SQL injection prevention
```

---

## 📈 Scaling possibility

```
Aujourd'hui (MVP)          Demain (Scale)
┌──────────────┐           ┌────────────────────┐
│  1 Vercel    │     →     │  Multi-region CDN  │
│  1 Supabase  │           │  Multiple replicas │
└──────────────┘           │  Caching layer     │
                           │  Load balancer     │
                           └────────────────────┘
```

---

## 📞 Ressources

- **Architecture** : [Next.js Docs](https://nextjs.org/docs)
- **Database** : [Supabase Docs](https://supabase.com/docs)
- **ORM** : [Prisma Docs](https://www.prisma.io/docs)
- **Hosting** : [Vercel Docs](https://vercel.com/docs)

---

**Version** : 1.0.0 | **Date** : Mai 2026 | **Status** : ✅ Production-ready
