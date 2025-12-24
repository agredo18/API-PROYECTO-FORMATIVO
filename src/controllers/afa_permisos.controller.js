// Controlador de Permisos - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todos los permisos
export const afaObtenerPermisos = async (req, res) => {
    try {
        const { afa_usuario, afa_servicio } = req.query;

        const afaFiltros = {};
        if (afa_usuario) afaFiltros.usuario = parseInt(afa_usuario);
        if (afa_servicio) afaFiltros.servicio = parseInt(afa_servicio);

        const afaPermisos = await afaPrisma.afa_permisos.findMany({
            where: afaFiltros,
            include: {
                afa_usuario: {
                    select: {
                        id_usuario_autonumerico: true,
                        persona: true
                    }
                },
                afa_servicio: {
                    select: {
                        nombre: true,
                        url: true,
                        afa_modulo: {
                            select: {
                                modulo: true
                            }
                        }
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaPermisos, `Se encontraron ${afaPermisos.length} permisos`);
    } catch (error) {
        console.error('Error AFA al obtener permisos:', error);
        return afaRespuestaError(res, 'Error al obtener permisos', 500, error.message);
    }
};

// Obtener un permiso por ID
export const afaObtenerPermisoPorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaPermiso = await afaPrisma.afa_permisos.findUnique({
            where: { id_permiso_autonumerico: parseInt(afa_id) },
            include: {
                afa_usuario: true,
                afa_servicio: {
                    include: {
                        afa_modulo: true
                    }
                }
            }
        });

        if (!afaPermiso) {
            return afaRespuestaNoEncontrado(res, `Permiso con ID ${afa_id} no encontrado`);
        }

        return afaRespuestaExito(res, afaPermiso, 'Permiso encontrado');
    } catch (error) {
        console.error('Error AFA al obtener permiso:', error);
        return afaRespuestaError(res, 'Error al obtener permiso', 500, error.message);
    }
};

// Crear un nuevo permiso
export const afaCrearPermiso = async (req, res) => {
    try {
        const { afa_usuario, afa_rol, afa_servicio } = req.body;

        if (!afa_usuario || !afa_rol || !afa_servicio) {
            return afaRespuestaError(res, 'Usuario, rol y servicio son requeridos', 400);
        }

        // Verificar si ya existe el permiso
        const afaPermisoExistente = await afaPrisma.afa_permisos.findFirst({
            where: {
                usuario: parseInt(afa_usuario),
                servicio: parseInt(afa_servicio)
            }
        });

        if (afaPermisoExistente) {
            return afaRespuestaError(res, 'El permiso ya existe para este usuario y servicio', 409);
        }

        const afaNuevoPermiso = await afaPrisma.afa_permisos.create({
            data: {
                usuario: parseInt(afa_usuario),
                rol: parseInt(afa_rol),
                servicio: parseInt(afa_servicio)
            },
            include: {
                afa_usuario: true,
                afa_servicio: true
            }
        });

        return afaRespuestaCreado(res, afaNuevoPermiso, 'Permiso creado exitosamente');
    } catch (error) {
        console.error('Error AFA al crear permiso:', error);
        return afaRespuestaError(res, 'Error al crear permiso', 500, error.message);
    }
};

// Eliminar un permiso
export const afaEliminarPermiso = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaPermisoExiste = await afaPrisma.afa_permisos.findUnique({
            where: { id_permiso_autonumerico: parseInt(afa_id) }
        });

        if (!afaPermisoExiste) {
            return afaRespuestaNoEncontrado(res, `Permiso con ID ${afa_id} no encontrado`);
        }

        await afaPrisma.afa_permisos.delete({
            where: { id_permiso_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Permiso eliminado exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar permiso:', error);
        return afaRespuestaError(res, 'Error al eliminar permiso', 500, error.message);
    }
};
