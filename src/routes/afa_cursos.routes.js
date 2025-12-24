// Rutas de Cursos - Andre Felipe Agredo
import express from 'express';
import {
  afaObtenerCursos,
  afaObtenerCursoPorId,
  afaCrearCurso,
  afaActualizarCurso,
  afaEliminarCurso
} from '../controllers/afa_cursos.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterCursos = express.Router();

// Aplicar middleware de autenticación a todas las rutas
afaRouterCursos.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Cursos
 *   description: Gestión de cursos por Andre Felipe Agredo
 */

/**
 * @swagger
 * /afa/cursos:
 *   get:
 *     summary: Obtener todos los cursos (AFA)
 *     tags: [AFA Cursos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: afa_programa
 *         schema:
 *           type: integer
 *         description: Filtrar por programa
 *       - in: query
 *         name: afa_area
 *         schema:
 *           type: integer
 *         description: Filtrar por área
 *     responses:
 *       200:
 *         description: Lista de cursos obtenida exitosamente
 */
afaRouterCursos.get('/', afaObtenerCursos);

/**
 * @swagger
 * /afa/cursos/{afa_id}:
 *   get:
 *     summary: Obtener un curso por ID (AFA)
 *     tags: [AFA Cursos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del curso
 *     responses:
 *       200:
 *         description: Curso encontrado
 *       404:
 *         description: Curso no encontrado
 */
afaRouterCursos.get('/:afa_id', afaObtenerCursoPorId);

/**
 * @swagger
 * /afa/cursos:
 *   post:
 *     summary: Crear un nuevo curso (AFA)
 *     tags: [AFA Cursos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - afa_codigo
 *               - afa_fecha_inicio
 *               - afa_fecha_fin
 *               - afa_fecha_tentativa
 *               - afa_area
 *               - afa_programa
 *               - afa_lider
 *             properties:
 *               afa_codigo:
 *                 type: string
 *                 example: "ADSO-3063290"
 *               afa_fecha_inicio:
 *                 type: string
 *                 format: date
 *                 example: "2025-01-15"
 *               afa_fecha_fin:
 *                 type: string
 *                 format: date
 *                 example: "2025-12-15"
 *               afa_fecha_tentativa:
 *                 type: string
 *                 format: date
 *                 example: "2025-12-20"
 *               afa_area:
 *                 type: integer
 *                 example: 1
 *               afa_programa:
 *                 type: integer
 *                 example: 1
 *               afa_lider:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Curso creado exitosamente
 */
afaRouterCursos.post('/', afaCrearCurso);

/**
 * @swagger
 * /afa/cursos/{afa_id}:
 *   put:
 *     summary: Actualizar un curso (AFA)
 *     tags: [AFA Cursos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del curso
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               afa_codigo:
 *                 type: string
 *               afa_fecha_inicio:
 *                 type: string
 *                 format: date
 *               afa_fecha_fin:
 *                 type: string
 *                 format: date
 *               afa_fecha_tentativa:
 *                 type: string
 *                 format: date
 *               afa_area:
 *                 type: integer
 *               afa_programa:
 *                 type: integer
 *               afa_lider:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Curso actualizado exitosamente
 *       404:
 *         description: Curso no encontrado
 */
afaRouterCursos.put('/:afa_id', afaActualizarCurso);

/**
 * @swagger
 * /afa/cursos/{afa_id}:
 *   delete:
 *     summary: Eliminar un curso (AFA)
 *     tags: [AFA Cursos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del curso
 *     responses:
 *       200:
 *         description: Curso eliminado exitosamente
 *       404:
 *         description: Curso no encontrado
 */
afaRouterCursos.delete('/:afa_id', afaEliminarCurso);

export default afaRouterCursos;