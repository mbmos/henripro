# 🚀 Guide de déploiement — BELTEXCO Platform

## Déployer sur Vercel (gratuit)

### 1. Créer un compte Vercel

1. Allez sur https://vercel.com
2. Inscrivez-vous avec GitHub (recommandé)

### 2. Connecter votre repository GitHub

1. Sur Vercel, cliquez sur **"Import Project"**
2. Connectez votre compte GitHub
3. Sélectionnez `beltexco-platform`
4. Cliquez sur **"Import"**

### 3. Ajouter les variables d'environnement

Sur la page d'import Vercel, **avant** de cliquer sur **"Deploy"** :

1. Cliquez sur **"Environment Variables"**
2. Ajoutez les 3 variables :

| Clé | Valeur |
|---|---|
| `DATABASE_URL` | Votre URL pooling Supabase |
| `DIRECT_URL` | Votre URL directe Supabase |
| `JWT_SECRET` | `Beltexco2026` |

### 4. Déployer

Cliquez sur **"Deploy"** et attendez (≈2-3 minutes).

Une fois terminé, vous aurez une URL Vercel : `https://beltexco-platform.vercel.app`

### 5. Migrer la base en production

Depuis votre machine locale :

```bash
npm run db:push
npm run db:seed
```

Cela va créer les tables et les données **en production**.

## ✅ Vérifier le déploiement

1. Accédez à votre URL Vercel
2. Allez à `/login`
3. Connectez-vous avec :
   - Email : `mbarukumosambyabando@gmail.com`
   - Mot de passe : `Beltexco2026`

Si c'est bon, votre site est en production ! 🎉

## 📊 Déploiements ultérieurs

Chaque `git push` sur `main` redéploiera automatiquement :

```bash
git add .
git commit -m "feat: update products"
git push origin main
```

Vercel détectera le changement et redéploiera en quelques secondes.

## 🔒 Domaine personnalisé (optionnel)

Sur Vercel (Projects → Domains) :

1. Cliquez sur "Add Domain"
2. Entrez `beltexco.cd` (par exemple)
3. Configurez les DNS records chez votre registrar

## 🐛 Dépannage

### "Build failed"
Vérifiez que `npm run build` fonctionne en local

### "Database connection error"
- Vérifiez `DATABASE_URL` et `DIRECT_URL` dans Vercel → Settings → Environment Variables
- Assurez-vous que Supabase n'est pas en pause

### "Cannot find module '@prisma/client'"
Réexécutez `npm run db:push` en production

## 💾 Sauvegardes

Supabase sauvegarde automatiquement votre base (même en free tier).

Pour une sauvegarde manuelle :
1. Allez dans Supabase → Settings → Backups
2. Cliquez sur "Create manual backup"

## 📈 Monitoring

Sur Vercel (Analytics) :
- Temps de réponse
- Requêtes
- Erreurs

Sur Supabase (Settings → Logs) :
- Requêtes DB
- Erreurs
- Performance

---

Voilà, c'est en ligne ! 🚀
