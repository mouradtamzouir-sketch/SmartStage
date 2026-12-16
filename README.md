# SmartStage — Plateforme de Gestion des Offres de Stage

**Réalisé par :** EL ALLAOUI Faysal *(à compléter/vérifier avant remise)*  
**Formation :** EST Béni Mellal — Bachelor 2IADS — M117 : Architecture Web pour IA

---

## 1. Présentation et Architecture

**SmartStage** est une application web Full Stack permettant la consultation, la recherche, le filtrage, l'ajout, la modification et la suppression d'offres de stage.

### Schéma d'architecture

```mermaid
flowchart LR
    User["Utilisateur (Navigateur)"] --> React["Frontend React + Vite + Tailwind CSS v4<br/>(http://localhost:5173)"]
    React -->|"Requêtes HTTP JSON (fetch)"| Controller["Controller NestJS<br/>(StagesController : /stages)"]
    Controller -->|"Validation & délégation"| Service["Service NestJS<br/>(StagesService)"]
    Service -->|"Injection de dépendances"| Prisma["PrismaService / Prisma Client 6"]
    Prisma -->|"SQL via DATABASE_URL"| MySQL[("Base de données MySQL<br/>(smartstage.stages)")]
```

Flux des données : **React → Controller NestJS → Service NestJS → Prisma → MySQL** (retour au format **JSON**).

---

## 2. Structure du projet

```text
SmartStage/
├── frontend/                     # Application React + Vite + Tailwind CSS v4
│   ├── src/
│   │   ├── components/           # Header.jsx, StageCard.jsx, StageFormModal.jsx, StageDetailModal.jsx, ConfirmDeleteModal.jsx
│   │   ├── data/                 # Données simulées initiales (stages.js, villes.js)
│   │   ├── services/             # Appels HTTP vers l'API NestJS (stageService.js)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── .env.example
├── backend/                      # API REST NestJS 11 + Prisma 6
│   ├── prisma/
│   │   ├── schema.prisma         # Modèle Stage mappé sur la table stages
│   │   └── seed.sql              # Création DB, 5 offres initiales et requêtes SQL de test
│   ├── src/
│   │   ├── prisma/               # PrismaModule et PrismaService
│   │   ├── stages/               # StagesModule, StagesController, StagesService, DTOs, validation
│   │   ├── app.module.ts
│   │   └── main.ts               # Activation CORS et démarrage sur le port 3000
│   └── .env.example
├── .gitignore
└── README.md
```

---

## 3. Prérequis

- **Node.js 22 LTS** (ou supérieur)
- **pnpm 10** (ou **npm**)
- **XAMPP** (Apache + MySQL + phpMyAdmin) ou serveur **MySQL 8 / MariaDB**

---

## 4. Configuration de la base de données MySQL & Prisma

### 4.1. Création de la base de données vide (Étape 5)
1. Démarrer **Apache** et **MySQL** dans le panneau de contrôle **XAMPP**.
2. Ouvrir **phpMyAdmin** (`http://localhost/phpmyadmin`).
3. Créer une base de données **vide** nommée `smartstage` (sans créer de table manuellement) :
   ```sql
   CREATE DATABASE IF NOT EXISTS smartstage CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

### 4.2. Variables d'environnement (Étape 6.2)
Dans `backend/`, copier `.env.example` vers `.env` :
```bash
cp .env.example .env
```
Contenu par défaut pour XAMPP :
```env
DATABASE_URL="mysql://root:@localhost:3306/smartstage"
PORT=3000
```

### 4.3. Synchronisation du modèle Prisma et insertion des données initiales (Étapes 6 & 7)
Dans `backend/` :
```bash
# Installer les dépendances
pnpm install   # ou npm install

# Générer le client Prisma
npx prisma generate

# Créer automatiquement la table stages dans MySQL (Prisma Migrate ou db push)
npx prisma db push
# ou pour créer une migration versionnée :
# npx prisma migrate dev --name init
```

Ensuite, dans **phpMyAdmin** (onglet *SQL* ou *Insérer*), exécuter le fichier [`backend/prisma/seed.sql`](backend/prisma/seed.sql) pour insérer les **5 offres initiales** et vérifier avec les requêtes SQL :
```sql
SELECT * FROM stages;
SELECT * FROM stages WHERE id = 1;
SELECT * FROM stages WHERE ville = 'Rabat';
```

---

## 5. Installation et lancement

### 5.1. Backend (`backend`)
```bash
cd SmartStage/backend
npm install          # ou pnpm install
npx prisma generate
npm run start:dev    # démarre sur http://localhost:3000
```

### 5.2. Frontend (`frontend`)
```bash
cd SmartStage/frontend
npm install
npm run dev          # démarre sur http://localhost:5173
```

---

## 6. Routes de l'API REST (`/stages`)

| Méthode | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/stages` | Liste de toutes les offres |
| `GET` | `/stages/:id` | Détails d'une offre (`404` si inexistante) |
| `GET` | `/stages/ville/:ville` | Filtrage des offres par ville |
| `POST` | `/stages` | Ajout d'une nouvelle offre |
| `PATCH` | `/stages/:id` | Modification d'une offre (`404` si inexistante) |
| `DELETE` | `/stages/:id` | Suppression d'une offre (`404` si inexistante) |

---

## 7. Captures de l'application

> *Ajouter ici les captures d'écran de l'application en fonctionnement (liste des offres, filtres, détails, ajout/modification, phpMyAdmin).*
