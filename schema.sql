-- Actividad 8 - Diseno de API con base de datos MySQL
-- Alumno: Manuel Garcia-Llera Anon
-- Base de datos para un proyecto de tipo Blog (posts y autores)

DROP DATABASE IF EXISTS blog_db;
CREATE DATABASE blog_db
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE blog_db;


-- Tabla autores
CREATE TABLE autores (
  id         INT          NOT NULL AUTO_INCREMENT,
  nombre     VARCHAR(100) NOT NULL,
  email      VARCHAR(100) NOT NULL,
  imagen     VARCHAR(255) DEFAULT NULL,
  creado_en  DATETIME     DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY email_UNIQUE (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- Tabla posts
-- Cada post pertenece a un autor (relacion 1:N: un autor escribe muchos posts).
CREATE TABLE posts (
  id              INT          NOT NULL AUTO_INCREMENT,
  titulo          VARCHAR(150) NOT NULL,
  descripcion     MEDIUMTEXT   NOT NULL,
  fecha_creacion  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  categoria       VARCHAR(50)  NOT NULL,
  autor_id        INT          NOT NULL,
  creado_en       DATETIME     DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY fk_posts_autores_idx (autor_id),
  CONSTRAINT fk_posts_autores
    FOREIGN KEY (autor_id) REFERENCES autores (id)
    ON DELETE CASCADE
    ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- Datos de ejemplo

-- Autores
INSERT INTO autores (nombre, email, imagen) VALUES
('Ana Garcia',    'ana.garcia@blog.com',    'https://i.pravatar.cc/150?img=1'),
('Bruno Lopez',   'bruno.lopez@blog.com',   'https://i.pravatar.cc/150?img=2'),
('Carmen Diaz',   'carmen.diaz@blog.com',   'https://i.pravatar.cc/150?img=3'),
('Diego Morales', 'diego.morales@blog.com', 'https://i.pravatar.cc/150?img=4');

-- Posts
INSERT INTO posts (titulo, descripcion, fecha_creacion, categoria, autor_id) VALUES
('Introduccion a Node.js',        'Primeros pasos con Node.js y su ecosistema de paquetes.',        '2026-05-02 10:00:00', 'Backend',    1),
('Express desde cero',            'Como montar un servidor con Express y organizar las rutas.',     '2026-05-04 11:30:00', 'Backend',    1),
('MySQL para principiantes',      'Conceptos basicos de bases de datos relacionales con MySQL.',    '2026-05-05 09:15:00', 'Bases de datos', 2),
('Angular y signals',             'Que son los signals y como mejoran el rendimiento.',             '2026-05-06 16:45:00', 'Frontend',   2),
('Buenas practicas con Git',      'Commits con sentido, ramas y trabajo en equipo.',                '2026-05-07 12:00:00', 'Herramientas', 3),
('Validar datos con yup',         'Como validar el body de una peticion antes del controlador.',    '2026-05-08 18:20:00', 'Backend',    3),
('Maquetacion responsive',        'Flexbox, grid y breakpoints para adaptar la interfaz.',          '2026-05-09 08:40:00', 'Frontend',   4),
('Despliegue en la nube',         'Subir el frontend y el backend a servicios de hosting.',         '2026-05-10 14:10:00', 'DevOps',     4);
