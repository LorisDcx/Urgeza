# URGEZA — Project Brief · Shopify Store

> **Double DNA**: Fishing × Construction. Technical gear that works as hard as the people wearing it.

---

## 🎯 Vision du projet

Créer une boutique Shopify **haut de gamme et technique** pour URGEZA, une marque de vêtements qui s'adresse à deux communautés : les **pêcheurs passionnés** et les **travailleurs de la construction**. Le point commun : des gens qui exigent des vêtements durables, fonctionnels, qui résistent aux éléments.

Le site doit dégager une énergie **robuste, authentique, sans fioriture** — mais avec un level de finition visuelle qui rivalise avec les meilleures marques outdoor (Sitka, AFTCO, Carhartt, Huk).

---

## 🏗️ Stack technique

| Composant | Choix recommandé |
|-----------|-----------------|
| Plateforme | Shopify (thème custom via Dawn ou Hydrogen) |
| Frontend | Shopify Liquid + Alpine.js OU Shopify Hydrogen (React/Remix) si headless |
| Styles | Tailwind CSS + design tokens personnalisés |
| Animations | GSAP ou Motion (Framer Motion) pour les entrées de section |
| Médias | Shopify CDN + lazy loading natif |
| Recherche | Shopify Search & Discovery app |
| Filtres | Metafields + tags produits (catégorie, usage, saison) |

---

## 🎨 Direction artistique

### Identité visuelle

- **Palette primaire** : Noir profond `#0A0A0A` + Blanc cassé `#F5F0EB`
- **Accent** : Orange construction / pêche `#E8600A` — utilisé avec parcimonie (CTAs, highlights)
- **Secondaire** : Kaki militaire `#5C5240`, Gris acier `#3A3A3A`
- **Typographie** :
  - Display/Headlines : `Bebas Neue` ou `Dharma Gothic` (force, lisibilité)
  - Body/UI : `DM Sans` ou `Syne` (moderne, technique)
  - Accent/Labels : Monospace type `JetBrains Mono` pour les specs techniques

### Ambiance

Dark theme dominant, avec sections light pour contraste. Textures subtiles : grain, matière textile, métal brossé. Photos produit sur fond sombre ou en situation réelle (sur l'eau, sur chantier).

---

## 📐 Architecture du site

### Pages principales

```
/ ─── Homepage
├── /collections/peche          → Fishing Collection
├── /collections/construction   → Work Collection
├── /collections/all            → Tous les produits
├── /products/[slug]            → Fiche produit
├── /pages/notre-histoire        → Brand story
├── /pages/technologie           → Les matières & tech (UPF50+, etc.)
└── /pages/contact
```

### Sections Homepage (ordre recommandé)

1. **Hero full-screen** — Split visuel pêche / construction, tagline forte, CTA double
2. **Bande défilante** — "FISHING · CONSTRUCTION · UPF 50+ · SNAPBACK · SAISON 2026-2027 ·"
3. **Nouveautés / Collections** — Grid produits avec hover reveal (détail technique)
4. **Brand Statement** — "Conçu pour ceux qui ne s'arrêtent pas." — grand texte typographique
5. **Feature section** — Les 3 piliers : Durabilité / Protection UV / Style terrain
6. **Collection Casquettes** — Focus avec les 4 coloris Saison 2026-2027
7. **Social proof / UGC** — Photos clients sur l'eau ou sur chantier
8. **Newsletter** — Accès anticipé aux nouvelles collections

---

## 🧢 Catalogue produits (MVP)

### Catégorie Pêche
- Casquettes trucker (4 coloris — noir, navy/blanc, gris, kaki)
- T-shirts manches longues UPF 50+ (blanc, noir, couleurs)
- Cache-cou / gaiter solaire
- Vestes légères techniques

### Catégorie Construction / Work
- Casquettes snapback (logo UR brodé)
- T-shirts renforcés
- Vestes techniques coupe-vent

### Metafields à créer par produit
```
- usage: ["fishing", "construction", "both"]
- protection: ["UPF50+", "waterproof", "windproof"]
- saison: "2026-2027"
- matiere: string
- fit: ["regular", "slim", "oversize"]
```

---

## 🛠️ MCP Servers recommandés pour Windsurf

### Essentiels

| MCP | Utilité |
|-----|---------|
| **Shopify MCP** (`@shopify/dev-mcp`) | Accès direct à l'API Shopify Admin, création de produits, metafields, collections, thème |
| **Filesystem MCP** | Lecture/écriture des fichiers du thème Shopify en local |
| **GitHub MCP** | Versioning du thème, branches par feature |
| **Browser Tools MCP** | Preview live du thème, screenshots, debug CSS |

### Fortement recommandés

| MCP | Utilité |
|-----|---------|
| **Figma MCP** | Si tu as des maquettes à transposer fidèlement |
| **Cloudinary / Image MCP** | Optimisation automatique des photos produits |
| **Shopify Storefront API MCP** | Pour requêtes GraphQL headless si tu pars sur Hydrogen |

### Setup Shopify MCP dans Windsurf

```json
// .windsurfrules ou mcp_config.json
{
  "mcpServers": {
    "shopify": {
      "command": "npx",
      "args": ["@shopify/dev-mcp@latest"],
      "env": {
        "SHOPIFY_ACCESS_TOKEN": "{{ton_token_admin}}",
        "SHOPIFY_STORE_URL": "urgeza.myshopify.com"
      }
    },
    "filesystem": {
      "command": "npx",
      "args": ["@modelcontextprotocol/server-filesystem", "./theme"]
    },
    "github": {
      "command": "npx",
      "args": ["@modelcontextprotocol/server-github"],
      "env": { "GITHUB_TOKEN": "{{ton_github_token}}" }
    }
  }
}
```

---

## 📋 Rules / Skills Windsurf recommandées

### `.windsurfrules` (à la racine du projet)

```
# URGEZA Shopify — Windsurf Rules

## Contexte
Tu travailles sur la boutique Shopify d'URGEZA, une marque de vêtements techniques 
pour la pêche et la construction. Double audience : pêcheurs sportifs & travailleurs terrain.

## Stack
- Shopify Liquid (thème basé sur Dawn 15+)
- Tailwind CSS via CDN ou PostCSS selon setup
- Alpine.js pour l'interactivité légère (drawers, accordions, quick-add)
- GSAP pour les animations de scroll (ScrollTrigger)

## Design tokens à respecter
- Couleur primaire : #0A0A0A
- Accent : #E8600A
- Kaki : #5C5240
- Font display : Bebas Neue (Google Fonts)
- Font body : DM Sans

## Conventions de code
- Nommer les sections Liquid avec préfixe `urgeza-`
- Toujours utiliser les metafields pour les specs techniques
- Mobile-first, performance > effets
- Images : toujours utiliser `image_url` filter avec width adaptatif
- Lazy loading sur toutes les images hors hero

## Priorités
1. Performance Lighthouse > 85 mobile
2. Accessibilité WCAG AA
3. SEO : balises structurées produit (JSON-LD)
4. Expérience d'achat mobile fluide

## À ne PAS faire
- Ne pas utiliser de frameworks CSS lourds (Bootstrap)
- Ne pas créer de fichiers JS > 50kb non splittés  
- Ne pas hardcoder les textes (utiliser les settings du thème)
- Ne pas oublier les traductions FR/EN
```

---

## 🚀 Ordre de développement suggéré

### Phase 1 — Fondations (Semaine 1)
- [ ] Init thème Dawn, setup Tailwind + tokens
- [ ] Header : logo UR, navigation desktop/mobile, cart drawer
- [ ] Footer : liens, réseaux, newsletter
- [ ] Palette + typographie globale

### Phase 2 — Homepage (Semaine 1-2)
- [ ] Hero split (pêche / construction)
- [ ] Ticker band animé
- [ ] Grid collections
- [ ] Brand statement section

### Phase 3 — Produits (Semaine 2)
- [ ] Template fiche produit (galerie, variants, specs techniques via metafields)
- [ ] Template collection avec filtres (usage, couleur, taille)
- [ ] Quick add modal

### Phase 4 — Pages secondaires (Semaine 3)
- [ ] Notre histoire
- [ ] Page technologie (UPF 50+, matières)
- [ ] Contact

### Phase 5 — Polish & Launch (Semaine 3-4)
- [ ] Animations GSAP scroll
- [ ] Optimisation images Shopify CDN
- [ ] SEO : meta, JSON-LD, sitemap
- [ ] Tests mobile (iOS Safari, Chrome Android)
- [ ] Audit Lighthouse

---

## 📸 Assets à préparer

- [ ] Logo URGEZA en SVG (blanc + noir)
- [ ] Logo UR monogramme en SVG
- [ ] Photos produits fond sombre (casquettes, t-shirts)
- [ ] Photos lifestyle pêche (on-water shots)
- [ ] Photos lifestyle construction (on-site shots)
- [ ] Favicon 32x32 + Apple Touch Icon

---

## 💡 Prompt de démarrage pour Windsurf

```
Je veux créer un thème Shopify custom pour la marque URGEZA. 
Lis le fichier project.md à la racine. 

Commence par :
1. Initialiser un thème Dawn v15 avec Tailwind CSS configuré
2. Créer le fichier de tokens CSS (couleurs, typo) selon project.md
3. Modifier le header pour qu'il soit dark (#0A0A0A), 
   avec le logo URGEZA centré sur mobile et gauche sur desktop,
   navigation simple avec 4 liens (Pêche, Construction, Tout, Notre histoire),
   et une icône panier à droite

Utilise le MCP Shopify pour voir la structure actuelle du store et 
les collections existantes avant de commencer.
```

---

*Document généré le 28 mai 2026 — URGEZA v0.1*
