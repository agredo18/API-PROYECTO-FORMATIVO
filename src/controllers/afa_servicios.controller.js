// Controlador de Servicios - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todos los servicios
export const afaObtenerServicios = async (req, res) => {
    try {
        const { afa_modulo } = req.query;

        const afaFiltros = {};
        if (afa_modulo) afaFiltros.modulo = parseInt(afa_modulo);

        const afaServicios = await afaPrisma.afa_servicios.findMany({
            where: afaFiltros,
            include: {
                afa_modulo: {
                    select: {
                        modulo: true,
                        aplicativo_numerico: true
                    }
                },
                afa_permisos: {
                    select: {
                        id_permiso_autonumerico: true,
                        afa_usuario: {
                            select: {
                                persona: true
                            }
                        }
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaServicios, `Se encontraron ${afaServicios.length} servicios`);
    } catch (error) {
        console.error('Error AFA al obtener servicios:', error);
        return afaRespuestaError(res, 'Error al obtener servicios', 500, error.message);
    }
};

// Obtener un servicio por ID
export const afaObtenerServicioPorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaServicio = await afaPrisma.afa_servicios.findUnique({
            where: { id_servicio_autonumerico: parseInt(afa_id) },
            include: {
                afa_modulo: true,
                afa_permisos: {
                    include: {
                        afa_usuario: true
                    }
                }
            }
        });

        if (!afaServicio) {
            return afaRespuestaNoEncontrado(res, `Servicio con ID ${afa_id} no encontrado`);
        }

        return afaRespuestaExito(res, afaServicio, 'Servicio encontrado');
    } catch (error) {
        console.error('Error AFA al obtener servicio:', error);
        return afaRespuestaError(res, 'Error al obtener servicio', 500, error.message);
    }
};

// Crear un nuevo servicio
export const afaCrearServicio = async (req, res) => {
    try {
        const { afa_nombre, afa_url, afa_modulo } = req.body;

        if (!afa_nombre || !afa_url || !afa_modulo) {
            return afaRespuestaError(res, 'Nombre, URL y módulo son requeridos', 400);
        }

        const afaNuevoServicio = await afaPrisma.afa_servicios.create({
            data: {
                nombre: afa_nombre,
                url: afa_url,
                modulo: parseInt(afa_modulo)
            },
            include: {
                afa_modulo: true
            }
        });

        return afaRespuestaCreado(res, afaNuevoServicio, 'Servicio creado exitosamente');
    } catch (error) {
        console.error('Error AFA al crear servicio:', error);
        return afaRespuestaError(res, 'Error al crear servicio', 500, error.message);
    }
};

// Actualizar un servicio
export const afaActualizarServicio = async (req, res) => {
    try {
        const { afa_id } = req.params;
        const { afa_nombre, afa_url, afa_modulo } = req.body;

        const afaServicioExiste = await afaPrisma.afa_servicios.findUnique({
            where: { id_servicio_autonumerico: parseInt(afa_id) }
        });

        if (!afaServicioExiste) {
            return afaRespuestaNoEncontrado(res, `Servicio con ID ${afa_id} no encontrado`);
        }

        const afaServicioActualizado = await afaPrisma.afa_servicios.update({
            where: { id_servicio_autonumerico: parseInt(afa_id) },
            data: {
                ...(afa_nombre && { nombre: afa_nombre }),
                ...(afa_url && { url: afa_url }),
                ...(afa_modulo && { modulo: parseInt(afa_modulo) })
            },
            include: {
                afa_modulo: true
            }
        });

        return afaRespuestaExito(res, afaServicioActualizado, 'Servicio actualizado exitosamente');
    } catch (error) {
        console.error('Error AFA al actualizar servicio:', error);
        return afaRespuestaError(res, 'Error al actualizar servicio', 500, error.message);
    }
};

// Eliminar un servicio
export const afaEliminarServicio = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaServicioExiste = await afaPrisma.afa_servicios.findUnique({
            where: { id_servicio_autonumerico: parseInt(afa_id) }
        });

        if (!afaServicioExiste) {
            return afaRespuestaNoEncontrado(res, `Servicio con ID ${afa_id} no encontrado`);
        }

        await afaPrisma.afa_servicios.delete({
            where: { id_servicio_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Servicio eliminado exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar servicio:', error);
        return afaRespuestaError(res, 'Error al eliminar servicio', 500, error.message);
    }
};
