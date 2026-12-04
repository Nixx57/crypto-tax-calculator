#!/usr/bin/env bash
set -euo pipefail

REPO="$GITHUB_USER/$GITHUB_REPO"
TOKEN="$GITHUB_TOKEN"

# Initialise le dépôt git local (si pas déjà) et configure le remote
if [ ! -d .git ]; then
  git init
fi

# Ajouter ou mettre à jour le remote
if git remote get-url origin &>/dev/null; then
  git remote set-url origin https://x-access-token:${TOKEN}@github.com/${REPO}.git
else
  git remote add origin https://x-access-token:${TOKEN}@github.com/${REPO}.git
fi

# Commit des fichiers (en évitant les fichiers déjà versionnés)
git add .
git commit -m "Deploy static site"

# Push sur GitHub, force update pour garantir le contenu
git push -f origin main
