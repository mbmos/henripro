#!/bin/bash
# Script pour tester le projet en local

echo "🚀 Démarrage du test en local pour BELTEXCO..."
echo ""

# Étape 1 : Installer les dépendances
echo "📦 Installation des dépendances..."
npm install

# Étape 2 : Générer le client Prisma
echo "🔧 Génération du client Prisma..."
npx prisma generate

# Étape 3 : Vérifier la base de données
echo "🗄️  Synchronisation avec Supabase..."
npm run db:push

# Étape 4 : Build
echo "🏗️  Build de l'application..."
npm run build

# Étape 5 : Lancer le serveur
echo "✅ Démarrage du serveur de développement..."
echo ""
echo "🌐 Ouvrez http://localhost:3000 dans votre navigateur"
echo "📊 Appuyez sur Ctrl+C pour arrêter"
echo ""

npm run dev
