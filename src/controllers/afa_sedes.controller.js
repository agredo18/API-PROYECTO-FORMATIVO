// Controlador de Sedes - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todas las sedes
export const afaObtenerSedes = async (req, res) => {
    try {
        const { afa_centro } = req.query;

        const afaFiltros = {};
        if (afa_centro) afaFiltros.centro_formacion_numerico = parseInt(afa_centro);

        const afaSedes = await afaPrisma.afa_sedes.findMany({
            where: afaFiltros,
            include: {
                afa_centro: {
                    select: {
                        nombre: true
                    }
                },
                afa_ambientes: {
                    select: {
                        id_ambiente_autonumerico: true,
                        nombre: true
                    }
                },
                afa_areas: {
                    select: {
                        id_area_autonumerico: true,
                        nombre: true
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaSedes, `Se encontraron ${afaSedes.length} sedes`);
    } catch (error) {
        console.error('Error AFA al obtener sedes:', error);
        return afaRespuestaError(res, 'Error al obtener sedes', 500, error.message);
    }
};

// Obtener una sede por ID
export const afaObtenerSedePorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaSede = await afaPrisma.afa_sedes.findUnique({
            where: { id_sede_autonumerico: parseInt(afa_id) },
            include: {
                afa_centro: true,
                afa_ambientes: true,
                afa_areas: {
                    include: {
                        afa_cursos: true
                    }
                }
            }
        });

        if (!afaSede) {
            return afaRespuestaNoEncontrado(res, `Sede con ID ${afa_id} no encontrada`);
        }

        return afaRespuestaExito(res, afaSede, 'Sede encontrada');
    } catch (error) {
        console.error('Error AFA al obtener sede:', error);
        return afaRespuestaError(res, 'Error al obtener sede', 500, error.message);
    }
};

// Crear una nueva sede
export const afaCrearSede = async (req, res) => {
    try {
        const { afa_nombre, afa_centro_formacion_numerico } = req.body;

        if (!afa_nombre || !afa_centro_formacion_numerico) {
            return afaRespuestaError(res, 'Nombre y centro de formación son requeridos', 400);
        }

        const afaNuevaSede = await afaPrisma.afa_sedes.create({
            data: {
                nombre: afa_nombre,
                centro_formacion_numerico: parseInt(afa_centro_formacion_numerico)
            },
            include: {
                afa_centro: true
            }
        });

        return afaRespuestaCreado(res, afaNuevaSede, 'Sede creada exitosamente');
    } catch (error) {
        console.error('Error AFA al crear sede:', error);
        return afaRespuestaError(res, 'Error al crear sede', 500, error.message);
    }
};

// Actualizar una sede
export const afaActualizarSede = async (req, res) => {
    try {
        const { afa_id } = req.params;
        const { afa_nombre, afa_centro_formacion_numerico } = req.body;

        const afaSedeExiste = await afaPrisma.afa_sedes.findUnique({
            where: { id_sede_autonumerico: parseInt(afa_id) }
        });

        if (!afaSedeExiste) {
            return afaRespuestaNoEncontrado(res, `Sede con ID ${afa_id} no encontrada`);
        }

        const afaSedeActualizada = await afaPrisma.afa_sedes.update({
            where: { id_sede_autonumerico: parseInt(afa_id) },
            data: {
                ...(afa_nombre && { nombre: afa_nombre }),
                ...(afa_centro_formacion_numerico && { centro_formacion_numerico: parseInt(afa_centro_formacion_numerico) })
            },
            include: {
                afa_centro: true
            }
        });

        return afaRespuestaExito(res, afaSedeActualizada, 'Sede actualizada exitosamente');
    } catch (error) {
        console.error('Error AFA al actualizar sede:', error);
        return afaRespuestaError(res, 'Error al actualizar sede', 500, error.message);
    }
};

// Eliminar una sede
export const afaEliminarSede = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaSedeExiste = await afaPrisma.afa_sedes.findUnique({
            where: { id_sede_autonumerico: parseInt(afa_id) }
        });

        if (!afaSedeExiste) {
            return afaRespuestaNoEncontrado(res, `Sede con ID ${afa_id} no encontrada`);
        }

        await afaPrisma.afa_sedes.delete({
            where: { id_sede_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Sede eliminada exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar sede:', error);
        return afaRespuestaError(res, 'Error al eliminar sede', 500, error.message);
    }
};
