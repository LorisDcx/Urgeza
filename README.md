# URGEZA

Dépôt complet du projet Shopify URGEZA.

## Structure

- `theme/` : thème Shopify basé sur Dawn
- `shopify-admin/` : requêtes GraphQL d'administration de la boutique
- `scripts/` : outils locaux pour préparer les ressources
- `URGEZA_project.md` : brief produit, technique et direction artistique
- fichiers PDF/SVG à la racine : sources du logo

## Démarrage

Prérequis : Git, Node.js et Shopify CLI.

```powershell
git clone https://github.com/LorisDcx/Urgeza.git
cd Urgeza
shopify theme dev --path theme --store urgeza.myshopify.com
```

Les produits, collections, menus, médias et métachamps présents dans Shopify ne
sont pas versionnés dans ce dépôt.

## Sécurité

Les jetons Shopify, variables `.env`, données locales Shopify, logs et fichiers
temporaires sont exclus de Git. Ne jamais placer de secret directement dans une
requête GraphQL, un script ou un fichier du thème.
