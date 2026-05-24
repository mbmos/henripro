# 🎯 BELTEXCO - Plateforme E-commerce Next.js

> **Hébergement sur GitHub → Supabase → Vercel**  
> **Status** : ✅ Prêt pour production | **Version** : 1.0.0

---

## 🚀 Démarrage rapide (5 minutes)

```bash
# 1. Cloner/Accéder au repo
cd beltexco

# 2. Installer et lancer
npm install && npm run dev

# 3. Ouvrir dans le navigateur
# → http://localhost:3000 ✅
```

---

## 📚 Documentation - Où commencer ?

### 🎯 **Je suis nouveau sur ce projet**

👉 **Lire [CHECKLIST.md](CHECKLIST.md)** ← START HERE !

Inclut :
- ✅ Checklist complète étape par étape
- ✅ Phase 1 : GitHub (5 min)
- ✅ Phase 2 : Configuration (5 min)  
- ✅ Phase 3 : Test local (10 min)
- ✅ Phase 4 : Vercel (10 min)
- ✅ Phase 5 : Sécurité (2 min)

### ⚡ **Je veux juste des commandes**

👉 **Voir [QUICK_COMMANDS.md](QUICK_COMMANDS.md)**

### 📖 **Je veux tout comprendre**

👉 **Consulter [DOCS_INDEX.md](DOCS_INDEX.md)**

---

## 📁 Guides disponibles

| Guide | Sujet |
|-------|-------|
| [SETUP.md](SETUP.md) | Démarrage ultra-rapide |
| [CHECKLIST.md](CHECKLIST.md) | **Checklist complète** |
| [QUICK_COMMANDS.md](QUICK_COMMANDS.md) | Commandes copy/paste |
| [DOCS_INDEX.md](DOCS_INDEX.md) | Index de toute la doc |
| [GITHUB_VERCEL_SETUP.md](GITHUB_VERCEL_SETUP.md) | Setup GitHub/Vercel |
| [SUPABASE_ENV_CONFIG.md](SUPABASE_ENV_CONFIG.md) | Variables env |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Déploiement complet |
| [ROADMAP.md](ROADMAP.md) | Feuille de route |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Diagrammes technique |
| [SETUP_COMPLETE.md](SETUP_COMPLETE.md) | Résumé config |

---

## 🛠️ Stack technique

```
✨ Frontend          Next.js 15 + React 19 + TypeScript
🎨 Styling           Tailwind CSS 4
⚙️ Backend           Next.js API Routes
🗄️ Database          Supabase (PostgreSQL)
🔗 ORM               Prisma
🔐 Authentication    JWT + bcryptjs
🌍 Hosting           Vercel
📦 Repository        GitHub
```

---

## 🎯 Les 4 étapes principales

### 1️⃣ GitHub (5 min)
```bash
git remote add origin https://github.com/USERNAME/beltexco.git
git branch -M main
git push -u origin main
```
→ Voir [GITHUB_VERCEL_SETUP.md](GITHUB_VERCEL_SETUP.md#1-création-du-dépôt-github)

### 2️⃣ Configuration locale (5 min)
```bash
npm install
npx prisma generate
npm run db:push
```
→ Voir [CHECKLIST.md](CHECKLIST.md#phase-3-test-en-local-10-minutes)

### 3️⃣ Test en local (10 min)
```bash
npm run dev
# Ouvrez http://localhost:3000
```
→ Voir [QUICK_COMMANDS.md](QUICK_COMMANDS.md#2-test-en-local)

### 4️⃣ Vercel + Supabase (10 min)
1. Vercel : Import depuis GitHub
2. Ajouter env vars
3. Redéployer
4. Supabase : Ajouter CORS

→ Voir [DEPLOYMENT.md](DEPLOYMENT.md)

---

## 📊 Architecture

```
Utilisateur
    ↓
Next.js App (Frontend + API)
    ↓
    ├─ Prisma ORM
    ↓
Supabase (PostgreSQL)
    
Hébergement: Vercel
Code: GitHub
Auth: JWT
```

→ Voir [ARCHITECTURE.md](ARCHITECTURE.md) pour diagrammes détaillés

---

## 🔐 Sécurité

- ✅ `.env.local` jamais sur GitHub
- ✅ Secrets dans Vercel seulement
- ✅ JWT_SECRET unique par environnement
- ✅ Passwords hashés
- ✅ CORS configuré

---

## 🚀 Workflow quotidien

```bash
# Développer
npm run dev
# → Faire des changements

# Committer
git add .
git commit -m "feat: description"
git push origin main

# Vercel redéploie automatiquement ✅
```

---

## 🐛 Dépannage

| Erreur | Solution |
|--------|----------|
| `npm: command not found` | Installer Node.js |
| Erreur Supabase | Vérifier `.env.local` |
| Build error Vercel | Voir [QUICK_COMMANDS.md](QUICK_COMMANDS.md#dépannage-rapide) |

---

## 📝 Scripts disponibles

```bash
npm run dev              # Serveur local
npm run build            # Build
npm run start            # Production
npm run lint             # Vérifier code
npm run db:push          # Sync BD
npm run db:seed          # Données test

# Scripts d'automation
.\test-local.ps1         # Windows
bash test-local.sh       # macOS/Linux
```

---

## ✨ Fichiers importants

```
.env.local              ⚠️  Secrets (jamais pousser)
.env.example            📋 Template
.gitignore              🔒 Fichiers ignorés
package.json            📦 Dépendances
prisma/schema.prisma    🗄️  Schéma BD
```

---

## 📞 Ressources

- 📖 [Next.js Docs](https://nextjs.org/docs)
- 🗄️ [Supabase Docs](https://supabase.com/docs)
- 🎨 [Tailwind CSS](https://tailwindcss.com/docs)
- 🔗 [Prisma Docs](https://www.prisma.io/docs)
- 🌍 [Vercel Docs](https://vercel.com/docs)

---

## 📋 Checklist avant Vercel

- [ ] `npm install` sans erreur
- [ ] `npm run dev` fonctionne
- [ ] Page d'accueil s'affiche
- [ ] Produits se chargent
- [ ] Pas d'erreurs console
- [ ] `git push origin main` réussi
- [ ] Dépôt visible sur GitHub

---

## 🎓 Parcours d'apprentissage

```
Nouveau ?          Visiteur              Dev expérimenté
  ↓                  ↓                      ↓
README.md      →  SETUP.md          →  ARCHITECTURE.md
  ↓                  ↓                      ↓
CHECKLIST.md   →  QUICK_COMMANDS.md  →  DEPLOYMENT.md
  ↓                  ↓                      ↓
DÉMARRER!      →  DÉMARRER!          →  DÉMARRER!
```

---

## 📊 Temps estimé

| Étape | Temps |
|-------|-------|
| Lire docs | 10 min |
| GitHub | 5 min |
| Test local | 10 min |
| Vercel | 10 min |
| Sécurité | 2 min |
| **TOTAL** | **~37 min** |

---

## 🎉 Prochaine étape

<div align="center">

### 👉 **[Lire CHECKLIST.md](CHECKLIST.md)** 👈

**Vous serez en production en moins d'une heure !**

</div>

---

## 📧 Questions ?

1. Lisez d'abord [QUICK_COMMANDS.md](QUICK_COMMANDS.md) (dépannage)
2. Consultez [DOCS_INDEX.md](DOCS_INDEX.md) (index complet)
3. Ressources externes (voir liens ci-dessus)

---

<div align="center">

**BELTEXCO Platform** | Groupe Rawji | 2026  
✅ Prêt pour la production

</div>

---

> **Astuce** : Gardez [QUICK_COMMANDS.md](QUICK_COMMANDS.md) ouvert pendant que vous travaillez ! 📌
