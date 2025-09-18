-- =============================================
-- Script SQL pour le Système de Gestion des Notes
-- Base de données: gestion_notes
-- Version: 1.0
-- Date: 18/09/2024
-- =============================================

-- Création de la base de données
CREATE DATABASE IF NOT EXISTS gestion_notes;
USE gestion_notes;

-- =============================================
-- CRÉATION DES TABLES
-- =============================================

-- Table des utilisateurs
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(100) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    role ENUM('STUDENT', 'TEACHER', 'ADMIN') NOT NULL,
    enabled BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table des semestres
CREATE TABLE semesters (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    active BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table des matières
CREATE TABLE subjects (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    code VARCHAR(20) NOT NULL UNIQUE,
    description TEXT,
    coefficient DECIMAL(3,1) NOT NULL,
    teacher_id BIGINT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE SET NULL
);

-- Table des notes
CREATE TABLE grades (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    value DECIMAL(4,2) NOT NULL CHECK (value >= 0 AND value <= 20),
    student_id BIGINT NOT NULL,
    subject_id BIGINT NOT NULL,
    semester_id BIGINT NOT NULL,
    type ENUM('EXAM', 'QUIZ', 'HOMEWORK', 'PROJECT', 'PARTICIPATION') NOT NULL,
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE,
    FOREIGN KEY (semester_id) REFERENCES semesters(id) ON DELETE CASCADE
);

-- =============================================
-- INSERTION DES DONNÉES DE TEST
-- =============================================

-- Utilisateurs (mot de passe: password123)
INSERT INTO users (username, email, password, first_name, last_name, role, enabled) VALUES
('admin', 'admin@gestion-notes.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Admin', 'Système', 'ADMIN', true),
('prof.martin', 'martin@gestion-notes.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Jean', 'Martin', 'TEACHER', true),
('prof.durand', 'durand@gestion-notes.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Marie', 'Durand', 'TEACHER', true),
('etudiant1', 'pierre@student.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Pierre', 'Dupont', 'STUDENT', true),
('etudiant2', 'sophie@student.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Sophie', 'Bernard', 'STUDENT', true),
('etudiant3', 'lucas@student.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Lucas', 'Moreau', 'STUDENT', true);

-- Semestres
INSERT INTO semesters (name, start_date, end_date, academic_year, active) VALUES
('Semestre 1', '2024-09-01', '2025-01-31', '2024-2025', true),
('Semestre 2', '2025-02-01', '2025-06-30', '2024-2025', false);

-- Matières
INSERT INTO subjects (name, code, description, coefficient, teacher_id) VALUES
('Mathématiques', 'MATH101', 'Mathématiques générales niveau 1', 3.0, 2),
('Physique', 'PHYS101', 'Physique générale et mécanique', 2.5, 2),
('Français', 'FRAN101', 'Littérature et expression écrite', 2.0, 3),
('Anglais', 'ANGL101', 'Anglais général et technique', 2.0, 3),
('Informatique', 'INFO101', 'Programmation et algorithmique', 3.0, 2);

-- Notes
INSERT INTO grades (value, student_id, subject_id, semester_id, type, comment) VALUES
-- Notes de Pierre Dupont
(16.0, 4, 1, 1, 'EXAM', 'Très bon travail en algèbre'),
(14.0, 4, 2, 1, 'QUIZ', 'Bonne compréhension des concepts'),
(12.0, 4, 3, 1, 'HOMEWORK', 'Peut mieux faire en rédaction'),
(15.0, 4, 4, 1, 'EXAM', 'Excellent niveau en anglais'),
(18.0, 4, 5, 1, 'PROJECT', 'Projet informatique remarquable'),

-- Notes de Sophie Bernard
(18.0, 5, 1, 1, 'EXAM', 'Excellente maîtrise des mathématiques'),
(16.0, 5, 2, 1, 'QUIZ', 'Très bonne analyse physique'),
(17.0, 5, 3, 1, 'HOMEWORK', 'Style littéraire développé'),
(14.0, 5, 4, 1, 'EXAM', 'Bon niveau général'),
(15.0, 5, 5, 1, 'PROJECT', 'Code bien structuré'),

-- Notes de Lucas Moreau
(13.0, 6, 1, 1, 'EXAM', 'Doit approfondir les bases'),
(11.0, 6, 2, 1, 'QUIZ', 'Difficultés en mécanique'),
(15.0, 6, 3, 1, 'HOMEWORK', 'Très créatif en expression'),
(12.0, 6, 4, 1, 'EXAM', 'Progrès à faire en grammaire'),
(16.0, 6, 5, 1, 'PROJECT', 'Bon esprit logique');

/*
COMPTES DE TEST (mot de passe: password123):

ADMINISTRATEUR:
- Username: admin
- Email: admin@gestion-notes.com

ENSEIGNANTS:
- Username: prof.martin (Jean Martin)
- Username: prof.durand (Marie Durand)

ÉTUDIANTS:
- Username: etudiant1 (Pierre Dupont)
- Username: etudiant2 (Sophie Bernard)
- Username: etudiant3 (Lucas Moreau)
*/