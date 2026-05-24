# ⚡ Démarrage Rapide — BELTEXCO Platform

Suivez ces 5 étapes pour avoir le projet en local en moins de 10 minutes.

---

## 📋 Étape 1 : Créer un projet Supabase (5 min)

1. Aller sur https://supabase.com
2. S'inscrire / Se connecter
3. Cliquer sur **"New Project"**
4. Remplir :
   - **Name** : `beltexco`
   - **Database Password** : Générer une clé sécurisée (copier-la !)
   - **Region** : Europe (au plus près)
5. Attendre que le projet soit créé
6. Aller dans **Settings → Database**
7. **Copier et coller** dans `.env.local` :
   - La **Connection Pooler** URL (port 6543) → `DATABASE_URL`
   - La **Direct connection** URL (port 5432) → `DIRECT_URL`

⚠️ **Garder le mot de passe en sécurité !**

---

## 📦 Étape 2 : Cloner & Installer (2 min)

```bash
# Cloner depuis GitHub (remplacer YOUR_USERNAME)
git clone https://github.com/YOUR_USERNAME/beltexco-platform.git
cd beltexco-platform

# Installer les dépendances
npm install
```

---

## 🔧 Étape 3 : Configurer .env.local (2 min)

Ouvrir le fichier `.env.local` et remplir les 3 variables :

```env
DATABASE_URL="postgresql://postgres:VOTRE_MOT_DE_PASSE@REFERENCE.pooler.supabase.com:6543/postgres?schema=public"
DIRECT_URL="postgresql://postgres:VOTRE_MOT_DE_PASSE@REFERENCE.db.supabase.com:5432/postgres?schema=public"
JWT_SECRET="beltexco-dev-secret"
NODE_ENV="development"
```

> 💡 Copier les URLs depuis Supabase Dashboard → Settings → Database → Connection string

---

## 🗄️ Étape 4 : Créer la Base de Données (1 min)

```bash
# Créer les tables
npx prisma db push

# Seeder données initiales (admin + 12 produits + exemples)
npx prisma db seed
```

---

## 🚀 Étape 5 : Démarrer le serveur (1 min)

```bash
npm run dev
```

Ouvrir http://localhost:3000 dans le navigateur ✅

---

## 🔓 Accéder à l'Admin

**URL** : http://localhost:3000/admin

| Email | Mot de passe |
|-------|--------------|
| `mbarukumosambyabando@gmail.com` | `Beltexco2026` |

---

## ❓ Troubleshooting

### Erreur : `DATABASE_URL not provided`
→ Vérifier que `.env.local` existe et contient les URLs Supabase

### Erreur : `prisma db push` échoue
→ Vérifier les URLs : pas d'espaces, pas de typos, mot de passe correct

### Port 3000 déjà utilisé
```bash
npm run dev -- -p 3001
```

### Supabase refuse la connexion
→ Attendre quelques minutes après la création du projet Supabase

---

## ✅ Vérification

Une fois démarré, vérifier :

- [ ] Page d'accueil accessible
- [ ] Catalogue de produits charge
- [ ] Page `/admin/produits` accessible après login
- [ ] Formulaire de commande fonctionne
- [ ] Message de succès après soumission

---

## 📝 Prochaines étapes

1. Customiser les textes/images si besoin
2. Déployer sur Vercel (voir README.md)
3. Configurer domaine personnalisé
4. Tester toutes les pages avant la soutenance

---

**Besoin d'aide ?** → Consulter `README.md` pour plus de détails.
