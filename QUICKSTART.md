# 🚀 Démarrage Rapide — BELTEXCO Platform

Prêt à lancer le projet en 5 minutes ?

## ✅ Checklist préalable

- [ ] Node.js 18+ installé (`node --version`)
- [ ] Git installé
- [ ] Compte Supabase créé (https://supabase.com)

## 📝 Étapes

### 1️⃣ Cloner et installer

```bash
git clone https://github.com/[username]/beltexco-platform.git
cd beltexco-platform
npm install
```

### 2️⃣ Configurer Supabase

1. Créez un projet gratuit sur https://supabase.com
2. Allez dans **Settings** → **Database**
3. Copiez les URLs (voir `SUPABASE_SETUP.md` pour plus de détails)

### 3️⃣ Configurer `.env.local`

```bash
cp .env.example .env.local
```

Remplissez avec vos URLs Supabase :

```env
DATABASE_URL="postgresql://postgres.[ref]:PASSWORD@aws-0-eu-central-1.pooling.supabase.com:6543/postgres"
DIRECT_URL="postgresql://postgres.[ref]:PASSWORD@aws-0-eu-central-1.supabase.co:5432/postgres"
JWT_SECRET="Beltexco2026"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 4️⃣ Initialiser la BD

```bash
npm run db:push      # Créer les tables
npm run db:seed      # Ajouter données + admin
```

### 5️⃣ Lancer le serveur

```bash
npm run dev
```

Accédez à http://localhost:3000

## 🔐 Connexion admin

```
Email : mbarukumosambyabando@gmail.com
Mot de passe : Beltexco2026
```

→ http://localhost:3000/login

## 📚 Documentation complète

- `README.md` — Guide complet
- `SUPABASE_SETUP.md` — Configuration détaillée Supabase
- `.env.example` — Variables d'environnement

## 🆘 Ça ne marche pas ?

```bash
# Vérifier les erreurs TypeScript
npm run build

# Réinitialiser la base
npm run db:push

# Relancer le seed
npm run db:seed
```

## 🎯 Prochaines étapes

1. ✅ Vérifier que le site fonctionne
2. 📸 Ajouter de vrais images produits
3. 🔗 Connecter GitHub et Vercel pour le déploiement
4. 🧪 Tester les formulaires et l'admin
5. 🚀 Déployer sur Vercel

---

**Besoin d'aide ?** → Lisez `README.md` ou `SUPABASE_SETUP.md`
