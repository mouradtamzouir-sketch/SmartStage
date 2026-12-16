-- Étape 5 : Création de la base de données vide
CREATE DATABASE IF NOT EXISTS smartstage
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE smartstage;

-- Étape 6.7 : Insertion des cinq offres initiales (après synchronisation Prisma)
INSERT INTO stages (titre, entreprise, ville, domaine, duree, description) VALUES
  (
    'Développeur Full Stack React / NestJS',
    'AtlasTech Solutions',
    'Casablanca',
    'Développement Web',
    '4 mois',
    'Participation à la conception et au développement d''une plateforme web SaaS avec React, TypeScript, NestJS et MySQL. Intégration d''API REST sécurisées et mise en place de tests unitaires.'
  ),
  (
    'Stagiaire Data Science & IA',
    'Rabat Data Lab',
    'Rabat',
    'Intelligence Artificielle',
    '6 mois',
    'Analyse exploratoire de données, entraînement de modèles de classification avec Python et scikit-learn, et exposition des prédictions via une API REST.'
  ),
  (
    'Développeur Backend Node.js / Prisma',
    'Mellal Digital',
    'Béni Mellal',
    'Développement Backend',
    '3 mois',
    'Modélisation de bases de données relationnelles MySQL avec Prisma ORM, développement de microservices NestJS et rédaction de la documentation technique.'
  ),
  (
    'Intégrateur UI/UX & React Tailwind',
    'Maghreb Creative',
    'Rabat',
    'Frontend & Design',
    '2 mois',
    'Création d''interfaces modernes et responsives avec React et Tailwind CSS v4 à partir de maquettes Figma, optimisation de l''accessibilité et des performances.'
  ),
  (
    'Ingénieur DevOps & Cloud Junior',
    'Maroc Cloud Services',
    'Casablanca',
    'Cloud & Infrastructure',
    '4 mois',
    'Automatisation du déploiement continu (CI/CD), conteneurisation d''applications web et supervision des services en environnement Linux.'
  );

-- Étape 7.1 : Requêtes SQL de vérification dans phpMyAdmin
-- 1. Consultation de toutes les offres
SELECT * FROM stages;

-- 2. Consultation d'une offre par identifiant
SELECT * FROM stages WHERE id = 1;

-- 3. Consultation des offres situées à Rabat
SELECT * FROM stages WHERE ville = 'Rabat';
