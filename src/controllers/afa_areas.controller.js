// Controlador de Áreas - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todas las áreas
export const afaObtenerAreas = async (req, res) => {
    try {
        const { afa_sede } = req.query;

        const afaFiltros = {};
        if (afa_sede) afaFiltros.sede = parseInt(afa_sede);

        const afaAreas = await afaPrisma.afa_areas.findMany({
            where: afaFiltros,
            include: {
                afa_sede: {
                    select: {
                        nombre: true,
                        afa_centro: {
                            select: {
                                nombre: true
                            }
                        }
                    }
                },
                afa_cursos: {
                    select: {
                        id_curso_autonumerico: true,
                        codigo: true
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaAreas, `Se encontraron ${afaAreas.length} áreas`);
    } catch (error) {
        console.error('Error AFA al obtener áreas:', error);
        return afaRespuestaError(res, 'Error al obtener áreas', 500, error.message);
    }
};

// Obtener un área por ID
export const afaObtenerAreaPorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaArea = await afaPrisma.afa_areas.findUnique({
            where: { id_area_autonumerico: parseInt(afa_id) },
            include: {
                afa_sede: true,
                afa_cursos: {
                    include: {
                        afa_programa: true
                    }
                }
            }
        });

        if (!afaArea) {
            return afaRespuestaNoEncontrado(res, `Área con ID ${afa_id} no encontrada`);
        }

        return afaRespuestaExito(res, afaArea, 'Área encontrada');
    } catch (error) {
        console.error('Error AFA al obtener área:', error);
        return afaRespuestaError(res, 'Error al obtener área', 500, error.message);
    }
};

// Crear una nueva área
export const afaCrearArea = async (req, res) => {
    try {
        const { afa_nombre, afa_sede } = req.body;

        if (!afa_nombre || !afa_sede) {
            return afaRespuestaError(res, 'Nombre y sede son requeridos', 400);
        }

        const afaNuevaArea = await afaPrisma.afa_areas.create({
            data: {
                nombre: afa_nombre,
                sede: parseInt(afa_sede)
            },
            include: {
                afa_sede: true
            }
        });

        return afaRespuestaCreado(res, afaNuevaArea, 'Área creada exitosamente');
    } catch (error) {
        console.error('Error AFA al crear área:', error);
        return afaRespuestaError(res, 'Error al crear área', 500, error.message);
    }
};

// Actualizar un área
export const afaActualizarArea = async (req, res) => {
    try {
        const { afa_id } = req.params;
        const { afa_nombre, afa_sede } = req.body;

        const afaAreaExiste = await afaPrisma.afa_areas.findUnique({
            where: { id_area_autonumerico: parseInt(afa_id) }
        });

        if (!afaAreaExiste) {
            return afaRespuestaNoEncontrado(res, `Área con ID ${afa_id} no encontrada`);
        }

        const afaAreaActualizada = await afaPrisma.afa_areas.update({
            where: { id_area_autonumerico: parseInt(afa_id) },
            data: {
                ...(afa_nombre && { nombre: afa_nombre }),
                ...(afa_sede && { sede: parseInt(afa_sede) })
            },
            include: {
                afa_sede: true
            }
        });

        return afaRespuestaExito(res, afaAreaActualizada, 'Área actualizada exitosamente');
    } catch (error) {
        console.error('Error AFA al actualizar área:', error);
        return afaRespuestaError(res, 'Error al actualizar área', 500, error.message);
    }
};

// Eliminar un área
export const afaEliminarArea = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaAreaExiste = await afaPrisma.afa_areas.findUnique({
            where: { id_area_autonumerico: parseInt(afa_id) }
        });

        if (!afaAreaExiste) {
            return afaRespuestaNoEncontrado(res, `Área con ID ${afa_id} no encontrada`);
        }

        await afaPrisma.afa_areas.delete({
            where: { id_area_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Área eliminada exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar área:', error);
        return afaRespuestaError(res, 'Error al eliminar área', 500, error.message);
    }
};
