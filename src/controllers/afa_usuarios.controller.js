// Controlador de Usuarios - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todos los usuarios
export const afaObtenerUsuarios = async (req, res) => {
  try {
    const afaUsuarios = await afaPrisma.afa_usuarios.findMany({
      include: {
        afa_credenciales: {
          select: {
            login: true,
            afa_rol: {
              select: {
                nombre: true
              }
            }
          }
        }
      }
    });

    return afaRespuestaExito(res, afaUsuarios, `Se encontraron ${afaUsuarios.length} usuarios`);
  } catch (error) {
    console.error('Error AFA al obtener usuarios:', error);
    return afaRespuestaError(res, 'Error al obtener usuarios', 500, error.message);
  }
};

// Obtener un usuario por ID
export const afaObtenerUsuarioPorId = async (req, res) => {
  try {
    const { afa_id } = req.params;

    const afaUsuario = await afaPrisma.afa_usuarios.findUnique({
      where: { id_usuario_autonumerico: parseInt(afa_id) },
      include: {
        afa_credenciales: {
          select: {
            login: true,
            afa_rol: true
          }
        },
        afa_accesos: {
          orderBy: { fecha_ingreso: 'desc' },
          take: 5
        },
        afa_permisos: true
      }
    });

    if (!afaUsuario) {
      return afaRespuestaNoEncontrado(res, `Usuario con ID ${afa_id} no encontrado`);
    }

    return afaRespuestaExito(res, afaUsuario, 'Usuario encontrado');
  } catch (error) {
    console.error('Error AFA al obtener usuario:', error);
    return afaRespuestaError(res, 'Error al obtener usuario', 500, error.message);
  }
};

// Crear un nuevo usuario
export const afaCrearUsuario = async (req, res) => {
  try {
    const { afa_persona, afa_aplicativo_numerico } = req.body;

    if (!afa_persona || !afa_aplicativo_numerico) {
      return afaRespuestaError(res, 'Persona y aplicativo son requeridos', 400);
    }

    const afaNuevoUsuario = await afaPrisma.afa_usuarios.create({
      data: {
        persona: afa_persona,
        aplicativo_numerico: parseInt(afa_aplicativo_numerico)
      }
    });

    return afaRespuestaCreado(res, afaNuevoUsuario, 'Usuario creado exitosamente');
  } catch (error) {
    console.error('Error AFA al crear usuario:', error);
    return afaRespuestaError(res, 'Error al crear usuario', 500, error.message);
  }
};

// Actualizar un usuario
export const afaActualizarUsuario = async (req, res) => {
  try {
    const { afa_id } = req.params;
    const { afa_persona, afa_aplicativo_numerico } = req.body;

    const afaUsuarioExiste = await afaPrisma.afa_usuarios.findUnique({
      where: { id_usuario_autonumerico: parseInt(afa_id) }
    });

    if (!afaUsuarioExiste) {
      return afaRespuestaNoEncontrado(res, `Usuario con ID ${afa_id} no encontrado`);
    }

    const afaUsuarioActualizado = await afaPrisma.afa_usuarios.update({
      where: { id_usuario_autonumerico: parseInt(afa_id) },
      data: {
        ...(afa_persona && { persona: afa_persona }),
        ...(afa_aplicativo_numerico && { aplicativo_numerico: parseInt(afa_aplicativo_numerico) })
      }
    });

    return afaRespuestaExito(res, afaUsuarioActualizado, 'Usuario actualizado exitosamente');
  } catch (error) {
    console.error('Error AFA al actualizar usuario:', error);
    return afaRespuestaError(res, 'Error al actualizar usuario', 500, error.message);
  }
};

// Eliminar un usuario
export const afaEliminarUsuario = async (req, res) => {
  try {
    const { afa_id } = req.params;

    const afaUsuarioExiste = await afaPrisma.afa_usuarios.findUnique({
      where: { id_usuario_autonumerico: parseInt(afa_id) }
    });

    if (!afaUsuarioExiste) {
      return afaRespuestaNoEncontrado(res, `Usuario con ID ${afa_id} no encontrado`);
    }

    await afaPrisma.afa_usuarios.delete({
      where: { id_usuario_autonumerico: parseInt(afa_id) }
    });

    return afaRespuestaExito(res, null, 'Usuario eliminado exitosamente');
  } catch (error) {
    console.error('Error AFA al eliminar usuario:', error);
    return afaRespuestaError(res, 'Error al eliminar usuario', 500, error.message);
  }
};