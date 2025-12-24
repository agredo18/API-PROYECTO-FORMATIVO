// Rutas de Autenticación - Andre Felipe Agredo
import express from 'express';
import { afaRegistrarUsuario, afaIniciarSesion, afaCerrarSesion } from '../controllers/afa_auth.controller.js';
import { afaVerificarToken } from '../middleware/afa_auth.middleware.js';

const afaRouterAuth = express.Router();

/**
 * @swagger
 * tags:
 *   name: AFA Auth
 *   description: Endpoints de autenticación de Andre Felipe Agredo
 */

/**
 * @swagger
 * /afa/auth/registro:
 *   post:
 *     summary: Registrar un nuevo usuario (AFA)
 *     tags: [AFA Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - afa_login
 *               - afa_password
 *               - afa_persona
 *               - afa_rol
 *               - afa_aplicativo
 *             properties:
 *               afa_login:
 *                 type: string
 *                 example: "afa_admin"
 *               afa_password:
 *                 type: string
 *                 example: "password123"
 *               afa_persona:
 *                 type: string
 *                 example: "Andre Felipe Agredo"
 *               afa_rol:
 *                 type: integer
 *                 example: 1
 *               afa_aplicativo:
 *                 type: integer
 *                 example: 1
 *     responses:
 *       201:
 *         description: Usuario registrado exitosamente
 *       409:
 *         description: El usuario ya existe
 */
afaRouterAuth.post('/registro', afaRegistrarUsuario);

/**
 * @swagger
 * /afa/auth/login:
 *   post:
 *     summary: Iniciar sesión y obtener token JWT (AFA)
 *     tags: [AFA Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - afa_login
 *               - afa_password
 *             properties:
 *               afa_login:
 *                 type: string
 *                 example: "afa_admin"
 *               afa_password:
 *                 type: string
 *                 example: "password123"
 *     responses:
 *       200:
 *         description: Sesión iniciada exitosamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 afa_status:
 *                   type: string
 *                   example: "success"
 *                 afa_datos:
 *                   type: object
 *                   properties:
 *                     afa_token:
 *                       type: string
 *                     afa_tipo:
 *                       type: string
 *                       example: "Bearer"
 *       401:
 *         description: Credenciales inválidas
 */
afaRouterAuth.post('/login', afaIniciarSesion);

/**
 * @swagger
 * /afa/auth/logout:
 *   post:
 *     summary: Cerrar sesión (AFA)
 *     tags: [AFA Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Sesión cerrada exitosamente
 *       401:
 *         description: No autorizado
 */
afaRouterAuth.post('/logout', afaVerificarToken, afaCerrarSesion);

export default afaRouterAuth;