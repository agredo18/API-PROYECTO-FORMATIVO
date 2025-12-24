// Rutas de Usuarios - Andre Felipe Agredo
import express from 'express';
import {
  afaObtenerUsuarios,
  afaObtenerUsuarioPorId,
  afaCrearUsuario,
  afaActualizarUsuario,
  afaEliminarUsuario
} from '../controllers/afa_usuarios.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterUsuarios = express.Router();

// Aplicar middleware de autenticación a todas las rutas
afaRouterUsuarios.use(afaVerificarToken);

/**
 * @swagger
 * tags:
 *   name: AFA Usuarios
 *   description: Gestión de usuarios por Andre Felipe Agredo
 */

/**
 * @swagger
 * /afa/usuarios:
 *   get:
 *     summary: Obtener todos los usuarios (AFA)
 *     tags: [AFA Usuarios]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuarios obtenida exitosamente
 *       401:
 *         description: No autorizado
 */
afaRouterUsuarios.get('/', afaObtenerUsuarios);

/**
 * @swagger
 * /afa/usuarios/{afa_id}:
 *   get:
 *     summary: Obtener un usuario por ID (AFA)
 *     tags: [AFA Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Usuario encontrado
 *       404:
 *         description: Usuario no encontrado
 */
afaRouterUsuarios.get('/:afa_id', afaObtenerUsuarioPorId);

/**
 * @swagger
 * /afa/usuarios:
 *   post:
 *     summary: Crear un nuevo usuario (AFA)
 *     tags: [AFA Usuarios]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - afa_persona
 *               - afa_aplicativo_numerico
 *             properties:
 *               afa_persona:
 *                 type: string
 *                 example: "Juan Perez"
 *               afa_aplicativo_numerico:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Usuario creado exitosamente
 */
afaRouterUsuarios.post('/', afaCrearUsuario);

/**
 * @swagger
 * /afa/usuarios/{afa_id}:
 *   put:
 *     summary: Actualizar un usuario (AFA)
 *     tags: [AFA Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               afa_persona:
 *                 type: string
 *               afa_aplicativo_numerico:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Usuario actualizado exitosamente
 *       404:
 *         description: Usuario no encontrado
 */
afaRouterUsuarios.put('/:afa_id', afaActualizarUsuario);

/**
 * @swagger
 * /afa/usuarios/{afa_id}:
 *   delete:
 *     summary: Eliminar un usuario (AFA)
 *     tags: [AFA Usuarios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: afa_id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del usuario
 *     responses:
 *       200:
 *         description: Usuario eliminado exitosamente
 *       404:
 *         description: Usuario no encontrado
 */
afaRouterUsuarios.delete('/:afa_id', afaEliminarUsuario);

export default afaRouterUsuarios;