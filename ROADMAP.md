# ✅ Feuille de route complète : GitHub → Supabase → Vercel

## 📋 Résumé des 5 étapes

```
┌─────────────────────────────────────────┐
│ 1. GITHUB - Créer dépôt                 │
│    ✅ FAIT - Dépôt local créé           │
│       À faire : Push sur GitHub         │
└─────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────┐
│ 2. CONFIGURATION LOCALE                 │
│    ✅ FAIT - .env.local configuré       │
│       À faire : Tester npm install      │
└─────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────┐
│ 3. TEST EN LOCAL                        │
│    À faire : npm run dev                │
└─────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────┐
│ 4. VERCEL - Configuration               │
│    À faire : Importer depuis GitHub     │
│    À faire : Ajouter env vars           │
└─────────────────────────────────────────┘
                     ↓
┌─────────────────────────────────────────┐
│ 5. SUPABASE - Production (CORS)         │
│    À faire : Ajouter domaine Vercel     │
└─────────────────────────────────────────┘
```

---

## 🔴 ÉTAPE 1 : GITHUB (À FAIRE)

### Commandes rapides :

```bash
# 1. Allez sur https://github.com → Créer nouveau repo
#    Nom : beltexco
#    Ne cochez PAS "Initialize repository"

# 2. Dans votre terminal local
cd c:\Users\POSTE\Documents\GitHub\Web apps\Project Henriette\Henripro\beltexco

# 3. Configurez votre identité Git (une fois)
git config --global user.email "votre-email@example.com"
git config --global user.name "Votre Nom"

# 4. Connectez au repo GitHub (remplacez USERNAME)
git remote add origin https://github.com/USERNAME/beltexco.git
git branch -M main
git push -u origin main

# ✅ Voilà ! Vérifiez sur GitHub
```

---

## 🔵 ÉTAPE 2 : TEST EN LOCAL (À FAIRE)

### Option A : Script automatique

```bash
# Windows PowerShell
.\test-local.ps1

# macOS/Linux
bash test-local.sh
```

### Option B : Commandes manuelles

```bash
# 1. Installer les dépendances
npm install

# 2. Générer Prisma
npx prisma generate

# 3. Synchroniser la BD
npm run db:push

# 4. Lancer le serveur
npm run dev

# 5. Ouvrez http://localhost:3000 ✅
```

### Checklist de vérification :

- [ ] Page d'accueil s'affiche
- [ ] Produits se chargent depuis Supabase
- [ ] Pas d'erreur dans la console
- [ ] Vous pouvez naviguer entre les pages

---

## 🟢 ÉTAPE 3 : VERCEL DEPLOYMENT

### 3.1 : Créer un compte Vercel

```
https://vercel.com → Sign up with GitHub
```

### 3.2 : Importer le projet

1. Dans Vercel : **Add New** → **Project**
2. Sélectionnez `beltexco` (depuis GitHub)
3. Cliquez **Deploy** (configuration auto-détectée)

### 3.3 : Ajouter les variables d'environnement

**Dans Vercel** : **Settings** → **Environment Variables**

Ajoutez ces 4 variables :

| Variable | Valeur | Note |
|----------|--------|------|
| `DATABASE_URL` | Votre URL Supabase pooling | Depuis `.env.local` |
| `DIRECT_URL` | Votre URL Supabase direct | Depuis `.env.local` |
| `JWT_SECRET` | Générer une nouvelle clé | ⚠️ Production ! |
| `NODE_ENV` | `production` | Important ! |

### 3.4 : Générer une clé JWT sécurisée

```bash
# Générer une clé aléatoire
openssl rand -base64 32

# Copier le résultat dans Vercel
```

### 3.5 : Redéployer

1. Onglet **Deployments**
2. Bouton **Redeploy** sur le dernier
3. Attendez 2-5 minutes ✅

---

## 🟡 ÉTAPE 4 : SÉCURISER SUPABASE

Allez dans votre projet Supabase :

**Settings** → **API** → **CORS**

Ajoutez : `https://votre-domaine.vercel.app`

(Le domaine est affiché dans Vercel après le déploiement)

---

## 📊 Workflow futur (répétitif)

À chaque modification :

```bash
# 1. Tester en local
npm run dev

# 2. Committer
git add .
git commit -m "Description courte"

# 3. Pousser
git push origin main

# 4. Vercel se redéploie automatiquement ✅
```

---

## 🆘 Dépannage rapide

| Problème | Solution |
|----------|----------|
| `npm: command not found` | Installez Node.js depuis nodejs.org |
| `.env.local` vide/manquant | Copiez depuis `.env.example` et remplissez |
| Erreur Supabase connexion | Vérifiez DATABASE_URL et DIRECT_URL |
| Build error sur Vercel | Vérifiez les logs : **Deployments** → **View logs** |
| CORS error en production | Ajoutez votre domaine dans Supabase CORS |

---

## 📞 Fichiers de référence

- [GITHUB_VERCEL_SETUP.md](GITHUB_VERCEL_SETUP.md) - Guide détaillé
- [SUPABASE_ENV_CONFIG.md](SUPABASE_ENV_CONFIG.md) - Configuration env
- [SUPABASE_SETUP.md](SUPABASE_SETUP.md) - Guide Supabase
- [DEPLOYMENT.md](DEPLOYMENT.md) - Guide déploiement
- `.env.example` - Template des variables

---

## ⏱️ Temps estimé

- GitHub push : **2 min**
- Test local : **5-10 min**
- Vercel setup : **5 min**
- Redéploiement : **3-5 min**

**TOTAL : ~20 minutes** pour être en production ! 🚀

---

**Dernière mise à jour** : Mai 2026  
**Status** : Prêt pour production ✅
