# 🚀 BELTEXCO Platform — Guide d'Installation Rapide

Bienvenue ! Voici comment mettre en place et déployer votre plateforme BELTEXCO.

---

## ⚡ En 5 minutes (Local)

### Étape 1️⃣ : Préparer les variables d'environnement

```bash
# Copier le fichier d'exemple
cp .env.example .env.local
```

**⚠️ IMPORTANT** : Vous devez créer un projet Supabase gratuit **AVANT** de continuer.

### Étape 2️⃣ : Créer votre projet Supabase

1. Aller sur https://supabase.com
2. Cliquer **"Create a project"** (gratuit)
3. Remplir les infos :
   - **Project name** : `beltexco` (ou ce que vous voulez)
   - **Database password** : Notez-le bien ! (ex: `MySecurePass123!`)
   - **Region** : Europe
4. Attendre ~2 minutes
5. Aller dans **Settings** → **Database** → **Connection string**
6. Copier les 2 URLs :

```
Transaction Pooler URL (port 6543)  →  DATABASE_URL
Direct connection (port 5432)       →  DIRECT_URL
```

### Étape 3️⃣ : Remplir `.env.local`

Éditer le fichier `.env.local` :

```env
# Remplacer YOUR_PASSWORD par votre mot de passe Supabase
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@[host-from-supabase]/postgres?schema=public"
DIRECT_URL="postgresql://postgres:YOUR_PASSWORD@[host-from-supabase]/postgres?schema=public"

JWT_SECRET="secret-key-123-change-in-production"
NODE_ENV="development"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**💡 Pour obtenir les URLs exactes :**
- Supabase Dashboard → Settings (⚙️) → Database
- Copier les URLs complètes avec le mot de passe

### Étape 4️⃣ : Installer et lancer

```bash
# Installer les dépendances
npm install

# Créer la base de données
npx prisma db push

# Remplir les données d'exemple
npx prisma db seed

# Lancer le serveur de développement
npm run dev
```

✅ **C'est fait !**

- **Site** : http://localhost:3000
- **Admin** : http://localhost:3000/login
  - Email : `mbarukumosambyabando@gmail.com`
  - Mot de passe : `Beltexco2026`

---

## 🌐 Déployer en ligne (15 minutes)

### Prérequis

- Compte GitHub (gratuit sur github.com)
- Compte Vercel (gratuit sur vercel.com)

### Étape 1️⃣ : Pousser sur GitHub

```bash
# Initialiser Git (si pas déjà fait)
git init
git add .
git commit -m "Initial commit: BELTEXCO platform"

# Créer un repo sur github.com (new repository)
git remote add origin https://github.com/YOUR_USERNAME/beltexco-platform.git
git push -u origin main
```

### Étape 2️⃣ : Déployer sur Vercel

1. Aller sur https://vercel.com/new
2. Cliquer **"Import Git Repository"**
3. Coller votre URL GitHub : `https://github.com/YOUR_USERNAME/beltexco-platform.git`
4. Cliquer **"Import"**
5. **Environment Variables** → Ajouter :

```
DATABASE_URL  = postgresql://postgres:YOUR_PASSWORD@[host]/postgres?schema=public
DIRECT_URL    = postgresql://postgres:YOUR_PASSWORD@[host]/postgres?schema=public
JWT_SECRET    = your-production-secret-key
NEXT_PUBLIC_APP_URL = https://beltexco-YOUR_USERNAME.vercel.app
```

6. Cliquer **"Deploy"** ✅

**➡️ Votre site est en ligne !**  
URL : `https://beltexco-YOUR_USERNAME.vercel.app`

---

## 📦 Ce qui a été créé pour vous

### Pages publiques
- ✅ **Accueil** : Hero + Produits vedettes + Catégories + CTA
- ✅ **Produits** : Catalogue avec filtres (catégorie/marque)
- ✅ **Détail produit** : Fiche complète avec image
- ✅ **Commandes** : Formulaire de commande clients
- ✅ **Galerie** : Grid visuelle des produits
- ✅ **À Propos** : Histoire de BELTEXCO depuis 1922
- ✅ **Contact** : Formulaire + coordonnées

### Pages Admin (protégées)
- ✅ **Login** : Authentification JWT sécurisée
- ✅ **Dashboard** : Stats (produits, commandes, messages)
- ✅ **Produits** : CRUD complet (créer/modifier/supprimer)
- ✅ **Commandes** : Liste + changement de statut
- ✅ **Messages** : Consulter les messages de contact

### Backend
- ✅ **API REST** : 6 endpoints pour produits, commandes, contacts, auth
- ✅ **Base de données** : Schéma Prisma complet (PostgreSQL)
- ✅ **Authentification** : JWT + cookies HttpOnly
- ✅ **Validation** : Côté serveur sur tous les formulaires

### Design
- ✅ **TailwindCSS v4** : Thème rouge/bleu/or BELTEXCO
- ✅ **Responsive** : Mobile-first, fonctionne sur tous les appareils
- ✅ **Composants réutilisables** : Button, Input, Card, Badge, etc.
- ✅ **Français intégral** : Interface 100% en français

### Données d'exemple
- ✅ **12 produits** : 6 marques propres + 6 marques internationales
- ✅ **3 commandes** : Pour tester le système
- ✅ **2 messages de contact** : Pour tester la messagerie

---

## 🔑 Compte Admin

**Email** : `mbarukumosambyabando@gmail.com`  
**Mot de passe** : `Beltexco2026`

⚠️ **IMPORTANT** : Changez ce mot de passe en production !

Pour changer :
```bash
npx prisma studio
# Aller dans la table "admins"
# Double-cliquer le mot de passe
# Générer un nouveau hash avec bcryptjs
```

---

## 📁 Structure du projet

```
beltexco/
├── prisma/
│   ├── schema.prisma      ← Schéma de la base de données
│   └── seed.ts            ← Données d'exemple (admin + produits)
├── src/
│   ├── app/               ← Pages Next.js et API routes
│   │   ├── page.tsx                    (Accueil)
│   │   ├── produits/                   (Catalogue)
│   │   ├── contact/                    (Contact)
│   │   ├── admin/                      (Espace admin protégé)
│   │   └── api/                        (API endpoints)
│   ├── components/        ← Composants React réutilisables
│   ├── lib/               ← Utilitaires (auth, validations, prisma)
│   ├── types/             ← Types TypeScript
│   └── app/globals.css    ← Thème TailwindCSS v4
├── middleware.ts          ← Protection des routes admin
├── package.json           ← Dépendances npm
├── tsconfig.json          ← Configuration TypeScript
├── .env.example           ← Variables d'environnement (template)
└── README.md              ← Documentation complète
```

---

## ✅ Checklist avant soutenance

- [ ] `.env.local` créé et rempli
- [ ] Supabase projet créé
- [ ] `npm install` exécuté
- [ ] `npx prisma db push` exécuté
- [ ] `npx prisma db seed` exécuté
- [ ] `npm run dev` fonctionne
- [ ] http://localhost:3000 s'ouvre
- [ ] Login admin réussit
- [ ] Code poussé sur GitHub
- [ ] Déploiement sur Vercel réussit
- [ ] URL Vercel accessible
- [ ] Tous les tests du README.md validés

---

## 🆘 Problèmes courants

### ❌ "Cannot find module 'jose'"

```bash
npm install  # Réinstaller les dépendances
```

### ❌ "PostgreSQL connection timeout"

- Vérifier DATABASE_URL dans `.env.local`
- Vérifier que Supabase n'est pas en pause (réactiver si besoin)

### ❌ "Port 3000 already in use"

```bash
npm run dev -- -p 3001  # Utiliser le port 3001
```

### ❌ "No admin user found"

```bash
npx prisma db seed  # Relancer le seed
```

---

## 📞 Support

Si vous avez des questions :

1. **README.md** — Documentation complète
2. **DEPLOYMENT.md** — Guide de déploiement détaillé
3. **SUPABASE_SETUP.md** — Configuration Supabase
4. **Prisma Docs** — https://prisma.io/docs
5. **Next.js Docs** — https://nextjs.org/docs

---

## 🎉 Félicitations !

Vous avez maintenant une **plateforme e-commerce complète** pour BELTEXCO :
- ✅ Design professionnel au couleurs BELTEXCO
- ✅ 100% en français
- ✅ Responsive (mobile-first)
- ✅ Authentification sécurisée
- ✅ Base de données robuste
- ✅ Prêt pour la production

**Bon courage pour votre soutenance ! 🚀**

---

*Créé pour le projet BELTEXCO — Groupe Rawji*  
*Plateforme de marketing et commercialisation des produits FMCG en RDC*
