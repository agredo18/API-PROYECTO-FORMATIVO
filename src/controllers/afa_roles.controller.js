// Controlador de Roles - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todos los roles
export const afaObtenerRoles = async (req, res) => {
    try {
        const afaRoles = await afaPrisma.afa_roles.findMany({
            include: {
                afa_aplicativo: true,
                afa_credenciales: {
                    select: {
                        login: true,
                        afa_usuario: {
                            select: {
                                persona: true
                            }
                        }
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaRoles, `Se encontraron ${afaRoles.length} roles`);
    } catch (error) {
        console.error('Error AFA al obtener roles:', error);
        return afaRespuestaError(res, 'Error al obtener roles', 500, error.message);
    }
};

// Obtener un rol por ID
export const afaObtenerRolPorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaRol = await afaPrisma.afa_roles.findUnique({
            where: { id_rol_autonumerico: parseInt(afa_id) },
            include: {
                afa_aplicativo: true,
                afa_credenciales: {
                    include: {
                        afa_usuario: true
                    }
                }
            }
        });

        if (!afaRol) {
            return afaRespuestaNoEncontrado(res, `Rol con ID ${afa_id} no encontrado`);
        }

        return afaRespuestaExito(res, afaRol, 'Rol encontrado');
    } catch (error) {
        console.error('Error AFA al obtener rol:', error);
        return afaRespuestaError(res, 'Error al obtener rol', 500, error.message);
    }
};

// Crear un nuevo rol
export const afaCrearRol = async (req, res) => {
    try {
        const { afa_nombre, afa_aplicativo_numerico } = req.body;

        if (!afa_nombre || !afa_aplicativo_numerico) {
            return afaRespuestaError(res, 'Nombre y aplicativo son requeridos', 400);
        }

        const afaNuevoRol = await afaPrisma.afa_roles.create({
            data: {
                nombre: afa_nombre,
                aplicativo_numerico: parseInt(afa_aplicativo_numerico)
            },
            include: {
                afa_aplicativo: true
            }
        });

        return afaRespuestaCreado(res, afaNuevoRol, 'Rol creado exitosamente');
    } catch (error) {
        console.error('Error AFA al crear rol:', error);
        return afaRespuestaError(res, 'Error al crear rol', 500, error.message);
    }
};

// Actualizar un rol
export const afaActualizarRol = async (req, res) => {
    try {
        const { afa_id } = req.params;
        const { afa_nombre, afa_aplicativo_numerico } = req.body;

        const afaRolExiste = await afaPrisma.afa_roles.findUnique({
            where: { id_rol_autonumerico: parseInt(afa_id) }
        });

        if (!afaRolExiste) {
            return afaRespuestaNoEncontrado(res, `Rol con ID ${afa_id} no encontrado`);
        }

        const afaRolActualizado = await afaPrisma.afa_roles.update({
            where: { id_rol_autonumerico: parseInt(afa_id) },
            data: {
                ...(afa_nombre && { nombre: afa_nombre }),
                ...(afa_aplicativo_numerico && { aplicativo_numerico: parseInt(afa_aplicativo_numerico) })
            },
            include: {
                afa_aplicativo: true
            }
        });

        return afaRespuestaExito(res, afaRolActualizado, 'Rol actualizado exitosamente');
    } catch (error) {
        console.error('Error AFA al actualizar rol:', error);
        return afaRespuestaError(res, 'Error al actualizar rol', 500, error.message);
    }
};

// Eliminar un rol
export const afaEliminarRol = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaRolExiste = await afaPrisma.afa_roles.findUnique({
            where: { id_rol_autonumerico: parseInt(afa_id) }
        });

        if (!afaRolExiste) {
            return afaRespuestaNoEncontrado(res, `Rol con ID ${afa_id} no encontrado`);
        }

        await afaPrisma.afa_roles.delete({
            where: { id_rol_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Rol eliminado exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar rol:', error);
        return afaRespuestaError(res, 'Error al eliminar rol', 500, error.message);
    }
};
