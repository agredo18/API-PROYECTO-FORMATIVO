// Middleware de autenticación JWT para rutas protegidas
import jwt from 'jsonwebtoken';

export const afaVerificarToken = async (req, res, next) => {
  try {
    // Obtener token del header Authorization
    const afaAuthHeader = req.headers['authorization'];
    
    if (!afaAuthHeader) {
      return res.status(401).json({
        afa_status: 'error',
        afa_mensaje: 'Token no proporcionado',
        afa_codigo: 'AFA_NO_TOKEN'
      });
    }

    // Extraer el token (formato: "Bearer TOKEN")
    const afaToken = afaAuthHeader.split(' ')[1];
    
    if (!afaToken) {
      return res.status(401).json({
        afa_status: 'error',
        afa_mensaje: 'Formato de token inválido',
        afa_codigo: 'AFA_INVALID_FORMAT'
      });
    }

    // Verificar el token
    const afaDecoded = jwt.verify(afaToken, process.env.JWT_SECRET);
    
    // Agregar datos del usuario al request
    req.afaUsuario = afaDecoded;
    
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        afa_status: 'error',
        afa_mensaje: 'Token expirado',
        afa_codigo: 'AFA_TOKEN_EXPIRED'
      });
    }
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        afa_status: 'error',
        afa_mensaje: 'Token inválido',
        afa_codigo: 'AFA_INVALID_TOKEN'
      });
    }
    
    return res.status(500).json({
      afa_status: 'error',
      afa_mensaje: 'Error al verificar token',
      afa_codigo: 'AFA_VERIFY_ERROR',
      afa_detalle: error.message
    });
  }
};

// Middleware opcional para verificar roles específicos
export const afaVerificarRol = (...afaRolesPermitidos) => {
  return (req, res, next) => {
    if (!req.afaUsuario) {
      return res.status(401).json({
        afa_status: 'error',
        afa_mensaje: 'Usuario no autenticado',
        afa_codigo: 'AFA_NO_AUTH'
      });
    }

    if (!afaRolesPermitidos.includes(req.afaUsuario.afa_rol)) {
      return res.status(403).json({
        afa_status: 'error',
        afa_mensaje: 'No tiene permisos para acceder a este recurso',
        afa_codigo: 'AFA_FORBIDDEN',
        afa_rol_requerido: afaRolesPermitidos,
        afa_rol_actual: req.afaUsuario.afa_rol
      });
    }

    next();
  };
};