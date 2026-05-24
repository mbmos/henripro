# Guide Complet : GitHub → Supabase → Vercel

## 📋 Table des matières
1. [Création du dépôt GitHub](#création-du-dépôt-github)
2. [Configuration Supabase en local](#configuration-supabase-en-local)
3. [Test en local](#test-en-local)
4. [Déploiement sur Vercel](#déploiement-sur-vercel)

---

## 1. Création du dépôt GitHub

### Étape 1.1 : Créer un nouveau dépôt sur GitHub

1. Allez sur [github.com](https://github.com)
2. Cliquez sur **+** en haut à droite → **New repository**
3. Configurez :
   - **Repository name** : `beltexco` (ou le nom que vous voulez)
   - **Description** : "BELTEXCO E-commerce Platform - Groupe Rawji"
   - **Public** ou **Private** selon votre préférence
   - **DO NOT** cochez "Initialize this repository" (nous avons déjà git init)
4. Cliquez sur **Create repository**

### Étape 1.2 : Connecter le dépôt local à GitHub

Exécutez ces commandes dans le terminal (remplacez `YOUR_USERNAME` et `beltexco`) :

```bash
cd path/to/beltexco

git remote add origin https://github.com/YOUR_USERNAME/beltexco.git
git branch -M main
git push -u origin main
```

**Exemple complet** :
```bash
git remote add origin https://github.com/jean-dupont/beltexco.git
git branch -M main
git push -u origin main
```

Vérifiez sur GitHub que les fichiers sont bien présents !

---

## 2. Configuration Supabase en local

### Étape 2.1 : Vérifier vos identifiants Supabase

1. Allez sur [supabase.com](https://supabase.com)
2. Connectez-vous à votre projet
3. Allez dans **Settings** → **Database** → **Connection string**
4. Copiez la connection string pour `Pooling mode` (celle avec `.pooler.`)
5. Copiez également la `Direct connection` URL

### Étape 2.2 : Mettre à jour `.env.local`

Votre fichier `.env.local` doit ressembler à ceci :

```dotenv
# ─── DATABASE ──────────────────────────────────────────────────────────
# Supabase PostgreSQL connection pooling
DATABASE_URL="postgresql://postgres.YOUR_PROJECT_ID:YOUR_PASSWORD@aws-0-YOUR_REGION.pooler.supabase.com:6543/postgres?pgbouncer=true"

# Direct connection for migrations
DIRECT_URL="postgresql://postgres.YOUR_PROJECT_ID:YOUR_PASSWORD@aws-0-YOUR_REGION.db.supabase.com:5432/postgres"

# ─── AUTHENTICATION ────────────────────────────────────────────────────
# JWT Secret — change in production
JWT_SECRET="beltexco-dev-secret-change-in-production"

# ─── DEPLOYMENT ────────────────────────────────────────────────────────
# Set to 'production' when deploying on Vercel
NODE_ENV="development"
```

**⚠️ IMPORTANT** : `.env.local` est dans `.gitignore` et ne sera jamais poussé sur GitHub (c'est voulu pour la sécurité).

---

## 3. Test en local

### Étape 3.1 : Installer les dépendances

```bash
cd path/to/beltexco
npm install
# ou
yarn install
```

### Étape 3.2 : Synchroniser la base de données

```bash
npm run db:push
# ou
yarn db:push
```

Cela créera les tables Prisma dans votre base Supabase.

### Étape 3.3 : (Optionnel) Seeder la base de données

Si vous avez des données de test :

```bash
npm run db:seed
# ou
yarn db:seed
```

### Étape 3.4 : Lancer le serveur de développement

```bash
npm run dev
# ou
yarn dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

**Vérifiez que** :
- ✅ La page d'accueil s'affiche correctement
- ✅ Les produits se chargent depuis Supabase
- ✅ Vous pouvez vous connecter/déconnecter
- ✅ Aucune erreur dans la console

---

## 4. Déploiement sur Vercel

### Étape 4.1 : Créer un compte Vercel

1. Allez sur [vercel.com](https://vercel.com)
2. Cliquez sur **Sign Up** → **Continue with GitHub**
3. Autorisez Vercel à accéder à vos repos GitHub

### Étape 4.2 : Importer le projet

1. Dans Vercel, cliquez sur **Add New...** → **Project**
2. Sélectionnez votre repo `beltexco`
3. Vercel détectera automatiquement que c'est un Next.js
4. Cliquez sur **Deploy** (Configuration par défaut OK pour maintenant)

### Étape 4.3 : Ajouter les variables d'environnement

1. Allez dans **Settings** → **Environment Variables**
2. Ajoutez ces variables (mêmes valeurs que `.env.local`) :

| Variable | Valeur |
|----------|--------|
| `DATABASE_URL` | Votre Supabase connection pooling |
| `DIRECT_URL` | Votre Supabase direct connection |
| `JWT_SECRET` | Générez une clé secrète long et complexe |
| `NODE_ENV` | `production` |

**Pour générer une clé JWT sécurisée** :
```bash
openssl rand -base64 32
```

3. Cliquez sur **Save**

### Étape 4.4 : Redéployer

1. Allez dans l'onglet **Deployments**
2. Cliquez sur **Redeploy** sur le dernier déploiement
3. Attendez que le déploiement se termine

Votre site est maintenant en ligne ! 🎉

---

## 📝 Workflow futur

### Pour chaque changement :

```bash
# 1. Faire vos modifications
# 2. Tester en local
npm run dev

# 3. Committer et pousser
git add .
git commit -m "Description des changements"
git push origin main

# 4. Vercel redéploiera automatiquement !
```

---

## 🔧 Dépannage

### Erreur : "Cannot find module .prisma/client"

```bash
npm install
npx prisma generate
npm run build
```

### Erreur de connexion Supabase en local

- Vérifiez que votre `.env.local` contient les bonnes URLs
- Testez la connexion :
```bash
npx prisma db execute --stdin < test-query.sql
```

### Site blanc sur Vercel

- Vérifiez les logs : **Settings** → **Function Logs**
- Assurez-vous que `DIRECT_URL` est configurée (nécessaire pour les migrations)

### Erreur CORS

Allez dans Supabase **Settings** → **API** et ajoutez `https://votre-domaine-vercel.vercel.app` dans les Origins CORS.

---

## 📚 Ressources utiles

- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [Vercel Docs](https://vercel.com/docs)

---

**Besoin d'aide ?** Vérifiez les fichiers existants :
- [SUPABASE_SETUP.md](SUPABASE_SETUP.md)
- [DEPLOYMENT.md](DEPLOYMENT.md)
- [QUICK_START.md](QUICK_START.md)
