# 🚀 Commandes rapides - Copy/Paste

## 1️⃣ GITHUB - Push en une seule fois

```bash
# Remplacez USERNAME par votre nom GitHub
git remote add origin https://github.com/USERNAME/beltexco.git
git branch -M main
git push -u origin main
```

---

## 2️⃣ TEST EN LOCAL

### Automatique (recommandé)

```bash
# Windows PowerShell
.\test-local.ps1

# macOS/Linux  
bash test-local.sh
```

### Manuel

```bash
npm install
npx prisma generate
npm run db:push
npm run dev
# Ouvrez http://localhost:3000
```

---

## 3️⃣ WORKFLOW QUOTIDIEN

```bash
# Après vos modifications
git add .
git commit -m "feat: description du changement"
git push origin main
# Vercel redéploie automatiquement ✅
```

---

## 4️⃣ GÉNÉRER UNE CLÉ JWT SÉCURISÉE

```bash
# Windows PowerShell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RNGCryptoServiceProvider]::new()
$rng.GetBytes($bytes)
[Convert]::ToBase64String($bytes)

# Copier le résultat → Vercel Environment Variables
```

---

## 5️⃣ VÉRIFIER LE STATUS GIT

```bash
git status          # Fichiers modifiés
git log --oneline   # Historique commits
git remote -v       # Remotes configurés
```

---

## 6️⃣ DÉPANNAGE RAPIDE

```bash
# Réinstaller node_modules
rm -r node_modules package-lock.json
npm install

# Regénérer Prisma
npx prisma generate

# Relancer le serveur
npm run dev

# Forcer un build
npm run build

# Tester la BD Supabase
npx prisma studio
```

---

## 7️⃣ INFORMATIONS À AVOIR SOUS LA MAIN

### Pour GitHub

```
Votre username GitHub : _______________
Repository URL : https://github.com/USERNAME/beltexco
Branch : main
```

### Pour Supabase

```
Projet URL : https://supabase.com/dashboard/projects
DATABASE_URL (pooling) : postgresql://...
DIRECT_URL : postgresql://...
```

### Pour Vercel

```
Vercel URL : https://vercel.com/dashboard
Domaine de l'app : ______.vercel.app
```

---

## 📱 En cas de problème

| Erreur | Commande |
|--------|----------|
| Impossible de push | `git config --global user.email "votre-email"` |
| npm: command not found | Installez Node.js |
| Prisma error | `npx prisma generate` |
| DB connection error | Vérifiez `.env.local` |
| Build error Vercel | Vérifiez Environment Variables |

---

## ✅ Checklist avant Vercel

- [ ] `git push origin main` réussi
- [ ] `npm run dev` fonctionne sans erreur
- [ ] Page d'accueil s'affiche
- [ ] Produits se chargent
- [ ] `.env.local` jamais pushé (dans `.gitignore`)

---

**Copier les sections au besoin !** 🎯
