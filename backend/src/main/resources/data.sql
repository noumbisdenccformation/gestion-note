-- Insertion des utilisateurs (mot de passe: password123)
INSERT INTO users (username, email, password, first_name, last_name, role, enabled, created_at, updated_at) VALUES
('admin', 'admin@gestion-notes.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Admin', 'Système', 'ADMIN', true, NOW(), NOW()),
('prof.martin', 'martin@gestion-notes.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Jean', 'Martin', 'TEACHER', true, NOW(), NOW()),
('prof.durand', 'durand@gestion-notes.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Marie', 'Durand', 'TEACHER', true, NOW(), NOW()),
('etudiant1', 'pierre@student.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Pierre', 'Dupont', 'STUDENT', true, NOW(), NOW()),
('etudiant2', 'sophie@student.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Sophie', 'Bernard', 'STUDENT', true, NOW(), NOW()),
('etudiant3', 'lucas@student.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.', 'Lucas', 'Moreau', 'STUDENT', true, NOW(), NOW());

-- Insertion des semestres
INSERT INTO semesters (name, start_date, end_date, academic_year, active, created_at, updated_at) VALUES
('Semestre 1', '2024-09-01', '2025-01-31', '2024-2025', true, NOW(), NOW()),
('Semestre 2', '2025-02-01', '2025-06-30', '2024-2025', false, NOW(), NOW());

-- Insertion des matières
INSERT INTO subjects (name, code, description, coefficient, teacher_id, created_at, updated_at) VALUES
('Mathématiques', 'MATH101', 'Mathématiques générales niveau 1', 3.0, 2, NOW(), NOW()),
('Physique', 'PHYS101', 'Physique générale et mécanique', 2.5, 2, NOW(), NOW()),
('Français', 'FRAN101', 'Littérature et expression écrite', 2.0, 3, NOW(), NOW()),
('Anglais', 'ANGL101', 'Anglais général et technique', 2.0, 3, NOW(), NOW()),
('Informatique', 'INFO101', 'Programmation et algorithmique', 3.0, 2, NOW(), NOW());

-- Insertion des notes
INSERT INTO grades (value, student_id, subject_id, semester_id, type, comment, created_at, updated_at) VALUES
-- Notes de Pierre Dupont
(16.0, 4, 1, 1, 'EXAM', 'Très bon travail en algèbre', NOW(), NOW()),
(14.0, 4, 2, 1, 'QUIZ', 'Bonne compréhension des concepts', NOW(), NOW()),
(12.0, 4, 3, 1, 'HOMEWORK', 'Peut mieux faire en rédaction', NOW(), NOW()),
(15.0, 4, 4, 1, 'EXAM', 'Excellent niveau en anglais', NOW(), NOW()),
(18.0, 4, 5, 1, 'PROJECT', 'Projet informatique remarquable', NOW(), NOW()),

-- Notes de Sophie Bernard
(18.0, 5, 1, 1, 'EXAM', 'Excellente maîtrise des mathématiques', NOW(), NOW()),
(16.0, 5, 2, 1, 'QUIZ', 'Très bonne analyse physique', NOW(), NOW()),
(17.0, 5, 3, 1, 'HOMEWORK', 'Style littéraire développé', NOW(), NOW()),
(14.0, 5, 4, 1, 'EXAM', 'Bon niveau général', NOW(), NOW()),
(15.0, 5, 5, 1, 'PROJECT', 'Code bien structuré', NOW(), NOW()),

-- Notes de Lucas Moreau
(13.0, 6, 1, 1, 'EXAM', 'Doit approfondir les bases', NOW(), NOW()),
(11.0, 6, 2, 1, 'QUIZ', 'Difficultés en mécanique', NOW(), NOW()),
(15.0, 6, 3, 1, 'HOMEWORK', 'Très créatif en expression', NOW(), NOW()),
(12.0, 6, 4, 1, 'EXAM', 'Progrès à faire en grammaire', NOW(), NOW()),
(16.0, 6, 5, 1, 'PROJECT', 'Bon esprit logique', NOW(), NOW());