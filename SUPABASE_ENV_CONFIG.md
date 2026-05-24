# Configuration Supabase - Guide local

## ✅ Votre configuration actuelle (.env.local)

Vos variables d'environnement sont configurées. Voici ce qu'elles contiennent :

### DATABASE_URL (Connection Pooling)
- **Utilisée pour** : Connexions applicatives en production
- **Région** : EU-West-1 (AWS Ireland)
- **Mode** : Pooling (pgBouncer)

### DIRECT_URL (Direct Connection)  
- **Utilisée pour** : Migrations Prisma
- **Connexion directe** : Bypass le pool

### JWT_SECRET
- **Valeur actuelle** : `beltexco-dev-secret-change-in-production-2025`
- **⚠️ À CHANGER en production** : Générez une nouvelle clé

## 🔐 Générer une nouvelle clé JWT pour production

Exécutez dans le terminal :

```bash
# Windows (PowerShell)
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes([guid]::NewGuid().ToString() + [guid]::NewGuid().ToString())) | ForEach-Object { $_ }

# Ou utilisez OpenSSL si disponible
openssl rand -base64 32
```

## 📊 Vérifier la configuration

Testez votre connexion Supabase :

```bash
# Générer le client Prisma
npx prisma generate

# Vérifier la connexion sans écrire
npx prisma db execute --stdin < /dev/null

# Voir le schéma
npx prisma studio
```

## 🚀 Étapes suivantes

1. **En local** :
   - ✅ Votre `.env.local` est prêt
   - Lancez `npm install` → `npm run dev`

2. **Sur Vercel** :
   - Utilisez les mêmes valeurs pour `DATABASE_URL` et `DIRECT_URL`
   - Générez une **nouvelle JWT_SECRET** pour production
   - Vercel redéploiera automatiquement

3. **Sécurité** :
   - `.env.local` ne sera JAMAIS poussé sur GitHub (dans `.gitignore`)
   - Les secrets ne restent que dans Vercel
