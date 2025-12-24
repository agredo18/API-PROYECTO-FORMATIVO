// Controlador de Centro de Formación - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todos los centros de formación
export const afaObtenerCentrosFormacion = async (req, res) => {
    try {
        const afaCentros = await afaPrisma.afa_centro_formacion.findMany({
            include: {
                afa_sedes: {
                    select: {
                        id_sede_autonumerico: true,
                        nombre: true
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaCentros, `Se encontraron ${afaCentros.length} centros de formación`);
    } catch (error) {
        console.error('Error AFA al obtener centros de formación:', error);
        return afaRespuestaError(res, 'Error al obtener centros de formación', 500, error.message);
    }
};

// Obtener un centro de formación por ID
export const afaObtenerCentroFormacionPorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaCentro = await afaPrisma.afa_centro_formacion.findUnique({
            where: { id_centro_autonumerico: parseInt(afa_id) },
            include: {
                afa_sedes: {
                    include: {
                        afa_ambientes: true,
                        afa_areas: true
                    }
                }
            }
        });

        if (!afaCentro) {
            return afaRespuestaNoEncontrado(res, `Centro de formación con ID ${afa_id} no encontrado`);
        }

        return afaRespuestaExito(res, afaCentro, 'Centro de formación encontrado');
    } catch (error) {
        console.error('Error AFA al obtener centro de formación:', error);
        return afaRespuestaError(res, 'Error al obtener centro de formación', 500, error.message);
    }
};

// Crear un nuevo centro de formación
export const afaCrearCentroFormacion = async (req, res) => {
    try {
        const { afa_nombre } = req.body;

        if (!afa_nombre) {
            return afaRespuestaError(res, 'El nombre es requerido', 400);
        }

        const afaNuevoCentro = await afaPrisma.afa_centro_formacion.create({
            data: {
                nombre: afa_nombre
            }
        });

        return afaRespuestaCreado(res, afaNuevoCentro, 'Centro de formación creado exitosamente');
    } catch (error) {
        console.error('Error AFA al crear centro de formación:', error);
        return afaRespuestaError(res, 'Error al crear centro de formación', 500, error.message);
    }
};

// Actualizar un centro de formación
export const afaActualizarCentroFormacion = async (req, res) => {
    try {
        const { afa_id } = req.params;
        const { afa_nombre } = req.body;

        const afaCentroExiste = await afaPrisma.afa_centro_formacion.findUnique({
            where: { id_centro_autonumerico: parseInt(afa_id) }
        });

        if (!afaCentroExiste) {
            return afaRespuestaNoEncontrado(res, `Centro de formación con ID ${afa_id} no encontrado`);
        }

        const afaCentroActualizado = await afaPrisma.afa_centro_formacion.update({
            where: { id_centro_autonumerico: parseInt(afa_id) },
            data: {
                ...(afa_nombre && { nombre: afa_nombre })
            }
        });

        return afaRespuestaExito(res, afaCentroActualizado, 'Centro de formación actualizado exitosamente');
    } catch (error) {
        console.error('Error AFA al actualizar centro de formación:', error);
        return afaRespuestaError(res, 'Error al actualizar centro de formación', 500, error.message);
    }
};

// Eliminar un centro de formación
export const afaEliminarCentroFormacion = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaCentroExiste = await afaPrisma.afa_centro_formacion.findUnique({
            where: { id_centro_autonumerico: parseInt(afa_id) }
        });

        if (!afaCentroExiste) {
            return afaRespuestaNoEncontrado(res, `Centro de formación con ID ${afa_id} no encontrado`);
        }

        await afaPrisma.afa_centro_formacion.delete({
            where: { id_centro_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Centro de formación eliminado exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar centro de formación:', error);
        return afaRespuestaError(res, 'Error al eliminar centro de formación', 500, error.message);
    }
};
