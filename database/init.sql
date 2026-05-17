SET NAMES utf8mb4;
CREATE DATABASE IF NOT EXISTS cv_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cv_db;

CREATE TABLE IF NOT EXISTS persona (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    ciudad VARCHAR(100) NOT NULL,
    foto VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS formacion (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    institucion VARCHAR(150) NOT NULL,
    anio VARCHAR(50) NOT NULL,
    persona_id INT,
    FOREIGN KEY (persona_id) REFERENCES persona(id) ON DELETE CASCADE
);

INSERT INTO persona (nombre, apellido, ciudad, foto) 
VALUES (
    'Israel', 
    'Bilbao', 
    'La Paz, Bolivia', 
    'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
);

INSERT INTO formacion (titulo, institucion, anio, persona_id) VALUES 
('Diplomado en Desarrollo Full Stack', 'Universidad Simon I. Patiño', '2025-2026', 1),
('Licenciatura en Informática', 'Universidad Mayor de San Andres', '2020-2024', 1);
