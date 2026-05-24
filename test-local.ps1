# Script pour tester le projet en local (Windows)

Write-Host "🚀 Démarrage du test en local pour BELTEXCO..." -ForegroundColor Green
Write-Host ""

# Étape 1 : Installer les dépendances
Write-Host "📦 Installation des dépendances..." -ForegroundColor Yellow
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erreur lors de l'installation" -ForegroundColor Red
    exit 1
}

# Étape 2 : Générer le client Prisma
Write-Host "🔧 Génération du client Prisma..." -ForegroundColor Yellow
npx prisma generate
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Attention : Erreur Prisma, mais on continue..." -ForegroundColor Yellow
}

# Étape 3 : Vérifier la base de données
Write-Host "🗄️  Synchronisation avec Supabase..." -ForegroundColor Yellow
npm run db:push
if ($LASTEXITCODE -ne 0) {
    Write-Host "⚠️  Attention : Erreur de synchronisation BD, mais on continue..." -ForegroundColor Yellow
}

# Étape 4 : Build
Write-Host "🏗️  Build de l'application..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erreur lors du build" -ForegroundColor Red
    exit 1
}

# Étape 5 : Lancer le serveur
Write-Host ""
Write-Host "✅ Démarrage du serveur de développement..." -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Ouvrez http://localhost:3000 dans votre navigateur" -ForegroundColor Cyan
Write-Host "📊 Appuyez sur Ctrl+C pour arrêter" -ForegroundColor Cyan
Write-Host ""

npm run dev
