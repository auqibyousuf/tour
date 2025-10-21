#!/bin/bash

# TourApp Deployment Script
echo "🚀 Starting TourApp deployment process..."

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
    git add .
    git commit -m "Initial commit: TourApp with all features"
    echo "✅ Git repository initialized"
else
    echo "📝 Adding changes to git..."
    git add .
    git commit -m "Update: TourApp features and fixes"
fi

# Check if Vercel CLI is installed
if ! command -v vercel &> /dev/null; then
    echo "📥 Installing Vercel CLI..."
    npm install -g vercel
fi

# Check if user is logged in to Vercel
if ! vercel whoami &> /dev/null; then
    echo "🔐 Please log in to Vercel..."
    vercel login
fi

echo "🚀 Deploying to Vercel..."
vercel --prod

echo "✅ Deployment complete!"
echo "📋 Next steps:"
echo "1. Set up MongoDB Atlas cluster"
echo "2. Configure environment variables in Vercel dashboard"
echo "3. Test your deployed application"
echo ""
echo "📖 For detailed instructions, see DEPLOYMENT.md"
