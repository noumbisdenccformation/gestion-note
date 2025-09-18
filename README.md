# Système de Gestion des Notes Étudiantes

## 🎯 Objectif
Application web complète pour les établissements scolaires permettant aux enseignants de saisir les notes, aux étudiants de consulter leurs résultats et aux administrateurs de générer des relevés officiels.

## 🏗️ Architecture

### Backend (Spring Boot 3)
- **Authentification JWT** avec rôles (Student/Teacher/Admin)
- **API RESTful** documentée avec Swagger
- **Base de données PostgreSQL** avec Hibernate/JPA
- **Sécurité renforcée** avec Spring Security

### Frontend (Angular 17)
- **Interface responsive** avec Tailwind CSS
- **Composants UI** avec PrimeNG
- **Graphiques** avec Chart.js
- **Architecture modulaire** par rôles

## 🚀 Installation et Démarrage

### Prérequis
- Java 17+
- Node.js 18+
- PostgreSQL 13+
- Maven 3.6+

### Base de données
```bash
# Créer la base de données PostgreSQL
createdb gestion_notes

# Importer les données de test
psql -d gestion_notes -f database/gestion_notes_export.sql
```

### Backend
```bash
cd backend
mvn spring-boot:run
```
L'API sera disponible sur http://localhost:8080

### Frontend
```bash
cd frontend
npm install
ng serve
```
L'application sera disponible sur http://localhost:4200

## 👥 Comptes de Test

**Mot de passe pour tous les comptes :** `password123`

### Administrateur
- **Username:** `admin`
- **Email:** admin@gestion-notes.com

### Enseignants
- **Username:** `prof.martin` (Jean Martin)
- **Username:** `prof.durand` (Marie Durand)

### Étudiants
- **Username:** `etudiant1` (Pierre Dupont)
- **Username:** `etudiant2` (Sophie Bernard)
- **Username:** `etudiant3` (Lucas Moreau)

## 📋 Fonctionnalités

### Interface Étudiant
- 📊 Tableau de bord personnel avec notes par matière
- 📈 Visualisation graphique des résultats
- 📥 Téléchargement des relevés de notes (PDF)
- 🔍 Filtrage des résultats par semestre

### Interface Enseignant
- ✏️ Saisie des notes avec validation automatique
- ⚖️ Gestion des coefficients par matière
- 📝 Ajout de commentaires sur les copies
- 👥 Vue des classes assignées

### Interface Administrateur
- 📑 Génération de relevés en masse (PDF)
- 📚 Gestion du catalogue des matières
- 📊 Statistiques globales de réussite
- 👥 Administration des comptes

## 🛠️ Stack Technique

| Composant | Technologies |
|-----------|-------------|
| **Frontend** | Angular 17, Tailwind CSS, PrimeNG |
| **Backend** | Spring Boot 3, Spring Security |
| **Base de données** | PostgreSQL, Hibernate |
| **Authentification** | JWT |
| **Documentation** | Swagger/OpenAPI |
| **PDF** | Apache PDFBox |

## 📁 Structure du Projet

```
projet gestion note/
├── backend/                 # API Spring Boot
│   ├── src/main/java/
│   │   └── com/gestion/notes/
│   │       ├── config/      # Configuration
│   │       ├── controller/  # Contrôleurs REST
│   │       ├── dto/         # Data Transfer Objects
│   │       ├── entity/      # Entités JPA
│   │       ├── repository/  # Repositories
│   │       ├── security/    # Sécurité JWT
│   │       └── service/     # Services métier
│   └── src/main/resources/
│       ├── application.yml  # Configuration
│       └── data.sql        # Données de test
├── frontend/               # Application Angular
│   └── src/app/
│       ├── auth/          # Authentification
│       ├── student/       # Interface étudiant
│       ├── teacher/       # Interface enseignant
│       ├── admin/         # Interface admin
│       ├── core/          # Services, guards, intercepteurs
│       └── shared/        # Composants partagés
├── database/              # Scripts SQL
│   └── gestion_notes_export.sql
└── README.md
```

## 🔗 API Endpoints

### Authentification
- `POST /api/auth/signin` - Connexion
- `POST /api/auth/signout` - Déconnexion

### Notes (Étudiants)
- `GET /api/student/grades` - Mes notes
- `GET /api/student/grades/semester/{id}` - Notes par semestre

### Notes (Enseignants)
- `POST /api/teacher/grades` - Créer une note
- `PUT /api/teacher/grades/{id}` - Modifier une note
- `DELETE /api/teacher/grades/{id}` - Supprimer une note

### Administration
- `GET /api/admin/grades` - Toutes les notes
- Documentation complète : http://localhost:8080/swagger-ui.html

## 🎨 Interfaces

### Dashboard Étudiant
- Vue d'ensemble des notes et moyennes
- Graphiques de progression
- Accès aux relevés PDF

### Dashboard Enseignant
- Saisie rapide des notes
- Gestion des matières assignées
- Statistiques de classe

### Dashboard Administrateur
- Vue globale du système
- Gestion des utilisateurs et matières
- Génération de rapports

## 🔒 Sécurité
- Authentification JWT
- Autorisation basée sur les rôles
- Validation des données
- Protection CORS configurée

## 📊 Base de Données
- **Users** : Gestion des utilisateurs (étudiants, enseignants, admins)
- **Subjects** : Catalogue des matières avec coefficients
- **Semesters** : Périodes académiques
- **Grades** : Notes avec types d'évaluation et commentaires

## 🚀 Déploiement
Le projet est configuré pour un déploiement avec Docker et peut être hébergé sur des plateformes cloud comme AWS, Azure ou Google Cloud.