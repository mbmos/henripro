# Configuration Supabase

Guide étape par étape pour configurer votre projet Supabase pour BELTEXCO.

## 📋 Prérequis

- Compte Supabase (gratuit sur https://supabase.com)
- Email valide pour la création du compte

## 🚀 Étapes de configuration

### 1. Créer un nouveau projet Supabase

1. Allez sur https://supabase.com
2. Cliquez sur **"Start your project"** ou connectez-vous si vous avez déjà un compte
3. Cliquez sur **"New Project"** ou **"Create a new project"**
4. Remplissez les informations :
   - **Name** : `beltexco-production` (ou un nom de votre choix)
   - **Database Password** : Définissez un mot de passe sécurisé (≥12 caractères)
   - **Region** : Sélectionnez la région la plus proche (ex: `eu-central-1` pour l'Europe)
5. Cliquez sur **"Create new project"**

⏳ Attendez 2-3 minutes que le projet soit créé.

### 2. Récupérer les credentials

Une fois le projet créé, allez dans **Settings** (⚙️) → **Database** :

#### a) URL de transaction pooling (pour développement)

1. Copiez le **"Connection string"** sous **"Pooling mode"** avec port **6543**
2. Ça ressemble à :
   ```
   postgresql://postgres.[project-ref]:[password]@aws-0-eu-central-1.pooling.supabase.com:6543/postgres
   ```

**Collez ceci dans `.env.local` comme `DATABASE_URL`**

#### b) URL de connexion directe (pour migrations)

1. Scrollez jusqu'à **"Connection string"** sous **"Connection parameters"** avec port **5432**
2. Ça ressemble à :
   ```
   postgresql://postgres.[project-ref]:[password]@aws-0-eu-central-1.supabase.co:5432/postgres
   ```

**Collez ceci dans `.env.local` comme `DIRECT_URL`**

### 3. Exemple de fichier `.env.local`

```env
DATABASE_URL="postgresql://postgres.abcdef123456:[your-password]@aws-0-eu-central-1.pooling.supabase.com:6543/postgres"
DIRECT_URL="postgresql://postgres.abcdef123456:[your-password]@aws-0-eu-central-1.supabase.co:5432/postgres"
JWT_SECRET="Beltexco2026"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4. Initialiser la base de données

En local, exécutez :

```bash
# Créer les tables
npm run db:push

# Remplir avec les données de démonstration
npm run db:seed
```

Vous devriez voir :
```
✅ Admin créé : mbarukumosambyabando@gmail.com
✅ 14 produits créés
✅ 3 commandes exemple créées
✅ 2 messages de contact créés
```

### 5. Vérifier dans Supabase Studio

1. Sur le dashboard Supabase, cliquez sur **"SQL Editor"** ou ouvrez https://supabase.com/dashboard/project/[your-project]/sql
2. Exécutez :
   ```sql
   SELECT COUNT(*) FROM products;
   SELECT COUNT(*) FROM "Admin";
   SELECT COUNT(*) FROM orders;
   SELECT COUNT(*) FROM contacts;
   ```

Vous devriez voir les données dans chaque table.

## 🚢 Déploiement en production

### Ajouter les variables à Vercel

1. Sur Vercel, allez dans votre projet BELTEXCO
2. **Settings** → **Environment Variables**
3. Ajoutez :
   - `DATABASE_URL` : valeur pooling
   - `DIRECT_URL` : valeur directe
   - `JWT_SECRET` : même secret qu'en local (ex: `Beltexco2026`)

4. Redéployez après avoir ajouté les variables

### Migrer la base en production

Une fois déployé sur Vercel :

```bash
# Depuis votre machine locale, migrez vers la prod
npm run db:push

# Seed production
npm run db:seed
```

## ⚠️ Important : Pause automatique

**Le free tier Supabase met en pause le projet après 7 jours d'inactivité.**

### Comment éviter la pause ?

1. **Accédez à la base au moins une fois par semaine** (via Supabase Studio ou votre app)
2. **Ou upgradez en plan payant** (https://supabase.com/pricing)

### Réactiver après une pause

Si votre projet est en pause :
1. Allez sur https://supabase.com/dashboard
2. Cliquez sur le projet
3. Vous verrez un message de pause avec un bouton **"Resume"**
4. Cliquez pour réactiver (prend quelques secondes)

**⚠️ CONSEIL : Réactivez manuellement 1-2 jours avant votre soutenance !**

## 🔍 Dépannage

### Erreur : "relation 'products' does not exist"
→ Exécutez `npm run db:push`

### Erreur de connexion à la base
→ Vérifiez `DATABASE_URL` et `DIRECT_URL` dans `.env.local`
→ Assurez-vous que le projet Supabase est **en cours d'exécution** (pas en pause)

### Le mot de passe est incorrect
→ Sur Supabase, allez dans **Settings** → **Database** → **Reset password**

### Je veux changer la région
→ Créez un nouveau projet et supprimez l'ancien

## 📞 Support

- **Docs Supabase** : https://supabase.com/docs
- **Status page** : https://supabase.io/status
- **Discord community** : https://discord.supabase.io

---

Une fois cela configuré, vous êtes prêt pour développer ! 🚀
