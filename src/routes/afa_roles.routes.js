// Rutas de Roles - Andre Felipe Agredo
import express from 'express';
import {
    afaObtenerRoles,
    afaObtenerRolPorId,
    afaCrearRol,
    afaActualizarRol,
    afaEliminarRol
} from '../controllers/afa_roles.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterRoles = express.Router();

// Aplicar middleware de autenticación a todas las rutas
afaRouterRoles.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Roles
 *   description: Gestión de roles por Andre Felipe Agredo
 */

/**
 * @swagger
 * /afa/roles:
 *   get:
 *     summary: Obtener todos los roles (AFA)
 *     tags: [AFA Roles]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de roles obtenida exitosamente
 */
afaRouterRoles.get('/', afaObtenerRoles);

/**
 * @swagger
 * /afa/roles/{afa_id}:
 *   get:
 *     summary: Obtener un rol por ID (AFA)
 *     tags: [AFA Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Rol encontrado
 */
afaRouterRoles.get('/:afa_id', afaObtenerRolPorId);

/**
 * @swagger
 * /afa/roles:
 *   post:
 *     summary: Crear un nuevo rol (AFA)
 *     tags: [AFA Roles]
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
 *               - afa_aplicativo_numerico
 *             properties:
 *               afa_nombre:
 *                 type: string
 *               afa_aplicativo_numerico:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Rol creado exitosamente
 */
afaRouterRoles.post('/', afaCrearRol);

/**
 * @swagger
 * /afa/roles/{afa_id}:
 *   put:
 *     summary: Actualizar un rol (AFA)
 *     tags: [AFA Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               afa_nombre:
 *                 type: string
 *               afa_aplicativo_numerico:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Rol actualizado exitosamente
 */
afaRouterRoles.put('/:afa_id', afaActualizarRol);

/**
 * @swagger
 * /afa/roles/{afa_id}:
 *   delete:
 *     summary: Eliminar un rol (AFA)
 *     tags: [AFA Roles]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Rol eliminado exitosamente
 */
afaRouterRoles.delete('/:afa_id', afaEliminarRol);

export default afaRouterRoles;
