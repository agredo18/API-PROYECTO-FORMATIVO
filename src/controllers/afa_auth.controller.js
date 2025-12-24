
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError } from '../utils/afa_response.js';

export const afaRegistrarUsuario = async (req, res) => {
  try {
    const { afa_login, afa_password, afa_persona, afa_rol, afa_aplicativo } = req.body;

    if (!afa_login || !afa_password || !afa_persona || !afa_rol || !afa_aplicativo) {
      return afaRespuestaError(res, 'Todos los campos son requeridos', 400);
    }

    const afaUsuarioExistente = await afaPrisma.afa_credenciales.findUnique({
      where: { login: afa_login }
    });

    if (afaUsuarioExistente) {
      return afaRespuestaError(res, 'El usuario ya existe', 409);
    }

    const afaSaltRounds = 10;
    const afaHashPassword = await bcrypt.hash(afa_password, afaSaltRounds);

    const afaNuevoUsuario = await afaPrisma.afa_usuarios.create({
      data: {
        persona: afa_persona,
        aplicativo_numerico: afa_aplicativo
      }
    });

    const afaCredenciales = await afaPrisma.afa_credenciales.create({
      data: {
        login: afa_login,
        password: afaHashPassword,
        rol: afa_rol,
        usuario: afaNuevoUsuario.id_usuario_autonumerico
      },
      include: {
        afa_usuario: true,
        afa_rol: true
      }
    });

    const { password, ...afaCredencialesSinPassword } = afaCredenciales;

    return afaRespuestaExito(
      res,
      afaCredencialesSinPassword,
      'Usuario registrado exitosamente',
      201
    );
  } catch (error) {
    console.error('Error AFA en registro:', error);
    return afaRespuestaError(res, 'Error al registrar usuario', 500, error.message);
  }
};

export const afaIniciarSesion = async (req, res) => {
  try {
    const { afa_login, afa_password } = req.body;

    if (!afa_login || !afa_password) {
      return afaRespuestaError(res, 'Login y password son requeridos', 400);
    }

    const afaCredenciales = await afaPrisma.afa_credenciales.findUnique({
      where: { login: afa_login },
      include: {
        afa_usuario: true,
        afa_rol: true
      }
    });

    if (!afaCredenciales) {
      return afaRespuestaError(res, 'Credenciales inválidas', 401);
    }

    const afaPasswordValido = await bcrypt.compare(afa_password, afaCredenciales.password);

    if (!afaPasswordValido) {
      return afaRespuestaError(res, 'Credenciales inválidas', 401);
    }

    const afaPayload = {
      afa_id: afaCredenciales.id_credencial_autonumerico,
      afa_usuario_id: afaCredenciales.usuario,
      afa_login: afaCredenciales.login,
      afa_rol: afaCredenciales.rol
    };

    const afaToken = jwt.sign(
      afaPayload,
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
    );

    await afaPrisma.afa_accesos.create({
      data: {
        token: afaToken.substring(0, 200),
        usuario_autonumerico: afaCredenciales.usuario,
        estado: 'activo'
      }
    });

    return afaRespuestaExito(res, {
      afa_token: afaToken,
      afa_tipo: 'Bearer',
      afa_expira_en: process.env.JWT_EXPIRES_IN || '24h',
      afa_usuario: {
        afa_id: afaCredenciales.usuario,
        afa_login: afaCredenciales.login,
        afa_rol: afaCredenciales.afa_rol.nombre
      }
    }, 'Sesión iniciada exitosamente');
  } catch (error) {
    console.error('Error AFA en login:', error);
    return afaRespuestaError(res, 'Error al iniciar sesión', 500, error.message);
  }
};

export const afaCerrarSesion = async (req, res) => {
  try {
    const afaToken = req.headers['authorization']?.split(' ')[1];
    
    if (afaToken) {
      await afaPrisma.afa_accesos.updateMany({
        where: {
          token: afaToken.substring(0, 200),
          estado: 'activo'
        },
        data: {
          estado: 'inactivo',
          fecha_salida: new Date()
        }
      });
    }

    return afaRespuestaExito(res, null, 'Sesión cerrada exitosamente');
  } catch (error) {
    console.error('Error AFA en logout:', error);
    return afaRespuestaError(res, 'Error al cerrar sesión', 500, error.message);
  }
};