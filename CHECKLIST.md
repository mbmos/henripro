# ✅ CHECKLIST COMPLÈTE - Hébergement sur GitHub/Vercel avec Supabase

## 🎯 Vue générale du processus

**Objectif** : Héberger BELTEXCO sur GitHub → Lier à Supabase → Tester en local → Déployer sur Vercel

---

## PHASE 1️⃣ : GITHUB (5 minutes)

### ✅ Étape 1.1 : Créer le dépôt GitHub
- [ ] Aller sur [github.com](https://github.com)
- [ ] Cliquez **+** → **New repository**
- [ ] Nom : `beltexco`
- [ ] Description : `BELTEXCO E-commerce Platform - Groupe Rawji`
- [ ] Sélectionnez **Public** ou **Private**
- [ ] **NE PAS** cocher "Initialize this repository"
- [ ] Cliquez **Create repository**

### ✅ Étape 1.2 : Configurer Git en local

```bash
# Remplacez USERNAME par votre nom d'utilisateur GitHub
git remote add origin https://github.com/USERNAME/beltexco.git
git branch -M main
git push -u origin main
```

**Vérification** : Allez sur GitHub et voyez si les fichiers sont présents ✅

---

## PHASE 2️⃣ : CONFIGURATION LOCALE (5 minutes)

### ✅ Étape 2.1 : Vérifier `.env.local`

Le fichier `.env.local` doit contenir :

```dotenv
DATABASE_URL="postgresql://postgres.XXXXX:XXXXX@aws-0-eu-west-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
DIRECT_URL="postgresql://postgres.XXXXX:XXXXX@aws-0-eu-west-1.db.supabase.com:5432/postgres"
JWT_SECRET="beltexco-dev-secret-change-in-production-2025"
NODE_ENV="development"
```

- [ ] `DATABASE_URL` contient votre URL Supabase pooling
- [ ] `DIRECT_URL` contient votre URL Supabase direct
- [ ] `JWT_SECRET` est défini (peut être n'importe quelle chaîne pour le dev)
- [ ] `NODE_ENV="development"`

**Source** : Allez sur votre projet Supabase → **Settings** → **Database** → **Connection string**

### ✅ Étape 2.2 : Vérifier `.gitignore`

- [ ] `.env.local` est dans `.gitignore` ✅
- [ ] `.next/` est dans `.gitignore` ✅
- [ ] `node_modules/` est dans `.gitignore` ✅

(Ceci empêche les secrets d'être poussés sur GitHub)

---

## PHASE 3️⃣ : TEST EN LOCAL (10 minutes)

### ✅ Étape 3.1 : Installer les dépendances

```bash
cd c:\Users\POSTE\Documents\GitHub\Web apps\Project Henriette\Henripro\beltexco
npm install
```

- [ ] Pas d'erreurs critiques
- [ ] Dossier `node_modules/` créé
- [ ] `package-lock.json` présent

### ✅ Étape 3.2 : Générer le client Prisma

```bash
npx prisma generate
```

- [ ] Client Prisma généré
- [ ] Dossier `node_modules/.prisma/` créé

### ✅ Étape 3.3 : Synchroniser avec Supabase

```bash
npm run db:push
```

- [ ] Tables créées dans Supabase ✅
- [ ] Schéma Prisma synchronisé

**Si erreur** : Vérifiez `DATABASE_URL` et `DIRECT_URL` dans `.env.local`

### ✅ Étape 3.4 : Lancer le serveur de développement

```bash
npm run dev
```

ou utilisez le script :

```bash
.\test-local.ps1    # Windows PowerShell
bash test-local.sh   # macOS/Linux
```

**Checklist de fonctionnement** :

- [ ] Terminal affiche "ready - started server on 0.0.0.0:3000"
- [ ] Ouvrez http://localhost:3000 dans le navigateur
- [ ] Page d'accueil s'affiche correctement
- [ ] Produits se chargent depuis Supabase
- [ ] Vous pouvez naviguer dans l'application
- [ ] Console JavaScript n'a pas d'erreurs rouges

**Problème ?** → Arrêtez (`Ctrl+C`) et consultez la section [Dépannage](#dépannage)

---

## PHASE 4️⃣ : VERCEL DEPLOYMENT (10 minutes)

### ✅ Étape 4.1 : Créer un compte Vercel

- [ ] Aller sur [vercel.com](https://vercel.com)
- [ ] Cliquez **Sign Up**
- [ ] Sélectionnez **Continue with GitHub**
- [ ] Autorisez Vercel à accéder à vos repos
- [ ] Compte Vercel créé ✅

### ✅ Étape 4.2 : Importer le projet

- [ ] Dans Vercel : **Add New** → **Project**
- [ ] Sélectionnez `beltexco` dans la liste
- [ ] Vercel détecte automatiquement Next.js
- [ ] Cliquez **Deploy**

**Note** : Vercel va faire un premier build (peut échouer sans env vars, c'est normal)

### ✅ Étape 4.3 : Ajouter les variables d'environnement

1. Allez dans le projet Vercel
2. **Settings** → **Environment Variables**
3. Ajoutez les 4 variables :

| Variable | Valeur | Source |
|----------|--------|--------|
| `DATABASE_URL` | `postgresql://...` | Depuis `.env.local` - URL pooling |
| `DIRECT_URL` | `postgresql://...` | Depuis `.env.local` - URL direct |
| `JWT_SECRET` | (nouvelle clé) | Générez une nouvelle clé |
| `NODE_ENV` | `production` | Production mode |

**Générer une nouvelle clé JWT** :

```bash
# Windows PowerShell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RNGCryptoServiceProvider]::new()
$rng.GetBytes($bytes)
[Convert]::ToBase64String($bytes)

# ou simplement
openssl rand -base64 32
```

4. Cliquez **Save**

### ✅ Étape 4.4 : Redéployer avec les nouvelles variables

- [ ] Allez dans l'onglet **Deployments**
- [ ] Sur le dernier déploiement, cliquez **Redeploy**
- [ ] Attendez 2-5 minutes

**Vérification** :

- [ ] Build réussi ✅
- [ ] Cliquez sur le domaine `.vercel.app`
- [ ] Page d'accueil s'affiche ✅
- [ ] Produits se chargent ✅

---

## PHASE 5️⃣ : SÉCURITÉ SUPABASE (2 minutes)

### ✅ Étape 5.1 : Configurer CORS

Allez dans votre projet Supabase :

1. **Settings** → **API** → **CORS**
2. Ajoutez votre domaine Vercel :
   ```
   https://votre-app.vercel.app
   ```
3. Cliquez **Save**

**Où trouver le domaine ?** Vercel affiche un domaine comme `beltexco-k3p9z.vercel.app`

---

## PHASE 6️⃣ : WORKFLOW FUTUR (répétitif)

À chaque fois que vous modifiez le code :

### 1️⃣ Tester en local

```bash
npm run dev
# Test, test, test...
# Arrêtez avec Ctrl+C
```

### 2️⃣ Committer les changements

```bash
git add .
git commit -m "feat: description courte du changement"
git push origin main
```

### 3️⃣ Vercel redéploie automatiquement

- [ ] Allez dans Vercel
- [ ] **Deployments** montre le nouveau déploiement
- [ ] Status passe de "Building" → "Ready"
- [ ] Votre site est à jour ! ✅

---

## 🆘 Dépannage

### Erreur : "Cannot connect to PostgreSQL"

**Cause** : `.env.local` invalide

**Solution** :
```bash
# Vérifiez que DATABASE_URL et DIRECT_URL sont corrects
cat .env.local
```

### Erreur : "Command not found: npm"

**Cause** : Node.js n'est pas installé

**Solution** :
- Installez Node.js depuis [nodejs.org](https://nodejs.org)
- Redémarrez le terminal
- Réessayez

### Erreur : "Module not found: .prisma/client"

**Cause** : Client Prisma pas généré

**Solution** :
```bash
npm install
npx prisma generate
npm run build
npm run dev
```

### Build error sur Vercel

**Cause** : Variables d'environnement manquantes

**Solution** :
- Allez dans Vercel → **Deployments** → Cliquez le déploiement échoué
- Cliquez **View logs** → Cherchez l'erreur
- Vérifiez **Settings** → **Environment Variables**
- Assurez-vous que `DATABASE_URL`, `DIRECT_URL`, et `JWT_SECRET` sont présents

### Site blanc ou erreur 500 sur Vercel

**Cause** : Problème de connexion Supabase en production

**Solution** :
1. Vérifiez CORS : Supabase → **Settings** → **API** → votre domaine présent ?
2. Vérifiez `NODE_ENV="production"` dans Vercel
3. Vérifiez que `DIRECT_URL` est défini (nécessaire pour les migrations)

---

## 📞 Besoin d'aide ?

### Consultez ces fichiers :

- [GITHUB_VERCEL_SETUP.md](GITHUB_VERCEL_SETUP.md) - Guide détaillé complet
- [ROADMAP.md](ROADMAP.md) - Feuille de route
- [SUPABASE_ENV_CONFIG.md](SUPABASE_ENV_CONFIG.md) - Configuration Supabase
- [.env.example](.env.example) - Template des variables
- [SUPABASE_SETUP.md](SUPABASE_SETUP.md) - Guide Supabase
- [DEPLOYMENT.md](DEPLOYMENT.md) - Guide déploiement

### Ressources externes :

- [Supabase Documentation](https://supabase.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)

---

## ⏱️ Temps total estimé

| Phase | Temps |
|-------|-------|
| Phase 1️⃣ : GitHub | 5 min |
| Phase 2️⃣ : Configuration | 5 min |
| Phase 3️⃣ : Test local | 10 min |
| Phase 4️⃣ : Vercel setup | 10 min |
| Phase 5️⃣ : Sécurité Supabase | 2 min |
| **TOTAL** | **~35 minutes** |

**Félicitations !** Après ça, vous serez en production ! 🚀

---

## 📝 Notes supplémentaires

- `master` vs `main` : Les dépôts récents utilisent `main` (nous l'avons changé avec `git branch -M main`)
- `.env.local` jamais sur GitHub grâce à `.gitignore`
- Vercel redéploie automatiquement à chaque push sur `main`
- JWT_SECRET doit être unique pour chaque environnement (local vs production)
- CORS doit inclure le domaine Vercel exact

---

**Status** : ✅ Prêt pour production  
**Dernière mise à jour** : Mai 2026  
**Créé pour** : BELTEXCO Platform
