// Rutas de Personas - Andre Felipe Agredo
import express from 'express';
import {
  afaObtenerPersonas,
  afaObtenerPersonaPorId,
  afaCrearPersona,
  afaActualizarPersona,
  afaEliminarPersona
} from '../controllers/afa_personas.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterPersonas = express.Router();

// Aplicar middleware de autenticación a todas las rutas
afaRouterPersonas.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Personas
 *   description: Gestión de personas por Andre Felipe Agredo
 */

/**
 * @swagger
 * /afa/personas:
 *   get:
 *     summary: Obtener todas las personas (AFA)
 *     tags: [AFA Personas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: afa_estado
 *         schema:
 *           type: string
 *         description: Filtrar por estado
 *       - in: query
 *         name: afa_municipio
 *         schema:
 *           type: integer
 *         description: Filtrar por municipio
 *     responses:
 *       200:
 *         description: Lista de personas obtenida exitosamente
 */
afaRouterPersonas.get('/', afaObtenerPersonas);

/**
 * @swagger
 * /afa/personas/{afa_id}:
 *   get:
 *     summary: Obtener una persona por ID (AFA)
 *     tags: [AFA Personas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la persona
 *     responses:
 *       200:
 *         description: Persona encontrada
 *       404:
 *         description: Persona no encontrada
 */
afaRouterPersonas.get('/:afa_id', afaObtenerPersonaPorId);

/**
 * @swagger
 * /afa/personas:
 *   post:
 *     summary: Crear una nueva persona (AFA)
 *     tags: [AFA Personas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - afa_nombre
 *               - afa_correo
 *               - afa_municipio
 *             properties:
 *               afa_nombre:
 *                 type: string
 *                 example: "Maria Rodriguez"
 *               afa_telefono:
 *                 type: string
 *                 example: "3001234567"
 *               afa_direccion:
 *                 type: string
 *                 example: "Calle 10 #20-30"
 *               afa_correo:
 *                 type: string
 *                 example: "maria@example.com"
 *               afa_genero:
 *                 type: string
 *                 example: "Femenino"
 *               afa_municipio:
 *                 type: integer
 *                 example: 1
 *               afa_cargo:
 *                 type: string
 *                 example: "Instructora"
 *               afa_estado:
 *                 type: string
 *                 example: "Activo"
 *     responses:
 *       201:
 *         description: Persona creada exitosamente
 */
afaRouterPersonas.post('/', afaCrearPersona);

/**
 * @swagger
 * /afa/personas/{afa_id}:
 *   put:
 *     summary: Actualizar una persona (AFA)
 *     tags: [AFA Personas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la persona
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               afa_nombre:
 *                 type: string
 *               afa_telefono:
 *                 type: string
 *               afa_direccion:
 *                 type: string
 *               afa_correo:
 *                 type: string
 *               afa_genero:
 *                 type: string
 *               afa_municipio:
 *                 type: integer
 *               afa_cargo:
 *                 type: string
 *               afa_estado:
 *                 type: string
 *     responses:
 *       200:
 *         description: Persona actualizada exitosamente
 *       404:
 *         description: Persona no encontrada
 */
afaRouterPersonas.put('/:afa_id', afaActualizarPersona);

/**
 * @swagger
 * /afa/personas/{afa_id}:
 *   delete:
 *     summary: Eliminar una persona (AFA)
 *     tags: [AFA Personas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID de la persona
 *     responses:
 *       200:
 *         description: Persona eliminada exitosamente
 *       404:
 *         description: Persona no encontrada
 */
afaRouterPersonas.delete('/:afa_id', afaEliminarPersona);

export default afaRouterPersonas;