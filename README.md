# SmartStage — Gestion des Offres de Stage

**Réalisé par :** TAMZOUIR MOURAD  
**Établissement :** EST Béni Mellal  
**Formation :** Bachelor 2IADS  
**Module :** M117 — Architecture Web pour IA

---

## 1. Présentation

SmartStage est une application web Full Stack dédiée à la gestion des offres de stage. Elle permet de consulter, rechercher, filtrer, ajouter, modifier et supprimer des offres à travers une interface simple et intuitive.

## 2. Technologies utilisées

- **Frontend :** React, Vite et Tailwind CSS v4.
- **Backend :** NestJS 11 et TypeScript.
- **Base de données :** MySQL.
- **ORM :** Prisma 6.

## 3. Architecture du projet

```text
SmartStage/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── prisma/
│   │   ├── stages/
│   │   ├── app.module.ts
│   │   └── main.ts
│   └── package.json
│
├── .gitignore
└── README.md
```

## 4. Installation et démarrage

**Prérequis :** Node.js 22, npm ou pnpm, et MySQL.

### Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npm run start:dev
```

API : `http://localhost:3000`

### Frontend

Dans un autre terminal :

```bash
cd frontend
npm install
npm run dev
```

Application : `http://localhost:5173`

## 5. API REST

| Méthode | Route | Description |
|---|---|---|
| GET | `/stages` | Afficher les offres |
| GET | `/stages/:id` | Consulter une offre |
| GET | `/stages/ville/:ville` | Filtrer par ville |
| POST | `/stages` | Ajouter une offre |
| PATCH | `/stages/:id` | Modifier une offre |
| DELETE | `/stages/:id` | Supprimer une offre |

## 6. Captures d'écran

*Les captures suivantes présenteront les principales interfaces de l'application :*

- Page d'accueil et liste des offres.
- Recherche et filtrage.
- Détails d'une offre.
- Ajout et modification.
- Gestion de la base de données.

## 7. Auteur

**TAMZOUIR MOURAD**  
EST Béni Mellal — Bachelor 2IADS

*Projet réalisé dans le cadre du module M117 — Architecture Web pour IA.*
