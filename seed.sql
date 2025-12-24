-- Script de Datos Iniciales para API SENA
-- Ejecutar después de crear las tablas con: npx prisma db push

USE sena_db;

-- 1. APLICATIVO
INSERT INTO Aplicativos (nombre) VALUES 
('Sistema SENA');

-- 2. ROLES
INSERT INTO roles (nombre, aplicativo_numerico) VALUES 
('Administrador', 1),
('Instructor', 1),
('Estudiante', 1);

-- 3. DEPARTAMENTOS
INSERT INTO departamentos (nombre) VALUES 
('Valle del Cauca'),
('Cundinamarca'),
('Antioquia');

-- 4. MUNICIPIOS
INSERT INTO municipios (nombre, departamento_numerico) VALUES 
('Cali', 1),
('Palmira', 1),
('Bogotá', 2),
('Medellín', 3);

-- 5. CENTRO DE FORMACIÓN
INSERT INTO centro_formacion (nombre) VALUES 
('Centro de Gestión Tecnológica de Servicios'),
('Centro de Diseño y Manufactura del Cuero');

-- 6. SEDES
INSERT INTO sedes (nombre, centro_formacion_numerico) VALUES 
('Sede Principal Cali', 1),
('Sede Norte', 1),
('Sede Sur', 2);

-- 7. ÁREAS
INSERT INTO areas (nombre, sede) VALUES 
('Desarrollo de Software', 1),
('Diseño Gráfico', 1),
('Gestión Administrativa', 2);

-- 8. PROGRAMAS
INSERT INTO programas (nombre, sigla) VALUES 
('Análisis y Desarrollo de Software', 'ADSO'),
('Diseño de Elementos Gráficos', 'DEG'),
('Gestión Empresarial', 'GE');

-- 9. PERSONAS (Instructores)
INSERT INTO personas (nombre, telefono, direccion, correo, genero, municipio, cargo, estado) VALUES 
('Andre Felipe Agredo', '3001234567', 'Calle 10 #20-30', 'andre.agredo@sena.edu.co', 'Masculino', 1, 'Instructor', 'Activo'),
('Maria Rodriguez', '3009876543', 'Carrera 5 #15-25', 'maria.rodriguez@sena.edu.co', 'Femenino', 1, 'Instructora', 'Activo'),
('Carlos Mendez', '3005551234', 'Avenida 8 #12-18', 'carlos.mendez@sena.edu.co', 'Masculino', 2, 'Instructor', 'Activo');

-- 10. PERSONAS (Estudiantes)
INSERT INTO personas (nombre, telefono, direccion, correo, genero, municipio, cargo, estado) VALUES 
('Juan Perez', '3101234567', 'Calle 20 #30-40', 'juan.perez@misena.edu.co', 'Masculino', 1, 'Estudiante', 'Activo'),
('Laura Garcia', '3109876543', 'Carrera 15 #25-35', 'laura.garcia@misena.edu.co', 'Femenino', 1, 'Estudiante', 'Activo'),
('Pedro Lopez', '3105551234', 'Avenida 18 #22-28', 'pedro.lopez@misena.edu.co', 'Masculino', 3, 'Estudiante', 'Activo');

-- 11. CURSOS
INSERT INTO cursos (codigo, fecha_inicio, fecha_fin, fecha_tentativa, area, programa, lider) VALUES 
('ADSO-2024-01', '2024-01-15', '2024-12-15', '2024-12-20', 1, 1, 1),
('DEG-2024-01', '2024-02-01', '2025-01-30', '2025-02-05', 2, 2, 2),
('GE-2024-01', '2024-03-01', '2025-02-28', '2025-03-05', 3, 3, 3);

-- 12. MATRÍCULAS
INSERT INTO matriculas (persona, curso) VALUES 
(4, 1), -- Juan en ADSO
(5, 1), -- Laura en ADSO
(6, 2); -- Pedro en DEG

-- VERIFICACIÓN
SELECT 'Datos insertados correctamente' AS Resultado;
SELECT COUNT(*) AS Total_Aplicativos FROM Aplicativos;
SELECT COUNT(*) AS Total_Roles FROM roles;
SELECT COUNT(*) AS Total_Personas FROM personas;
SELECT COUNT(*) AS Total_Cursos FROM cursos;
SELECT COUNT(*) AS Total_Matriculas FROM matriculas;
