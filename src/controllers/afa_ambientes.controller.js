// Controlador de Ambientes - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todos los ambientes
export const afaObtenerAmbientes = async (req, res) => {
    try {
        const { afa_sede } = req.query;

        const afaFiltros = {};
        if (afa_sede) afaFiltros.sede = parseInt(afa_sede);

        const afaAmbientes = await afaPrisma.afa_ambientes.findMany({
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
                }
            }
        });

        return afaRespuestaExito(res, afaAmbientes, `Se encontraron ${afaAmbientes.length} ambientes`);
    } catch (error) {
        console.error('Error AFA al obtener ambientes:', error);
        return afaRespuestaError(res, 'Error al obtener ambientes', 500, error.message);
    }
};

// Obtener un ambiente por ID
export const afaObtenerAmbientePorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaAmbiente = await afaPrisma.afa_ambientes.findUnique({
            where: { id_ambiente_autonumerico: parseInt(afa_id) },
            include: {
                afa_sede: {
                    include: {
                        afa_centro: true
                    }
                }
            }
        });

        if (!afaAmbiente) {
            return afaRespuestaNoEncontrado(res, `Ambiente con ID ${afa_id} no encontrado`);
        }

        return afaRespuestaExito(res, afaAmbiente, 'Ambiente encontrado');
    } catch (error) {
        console.error('Error AFA al obtener ambiente:', error);
        return afaRespuestaError(res, 'Error al obtener ambiente', 500, error.message);
    }
};

// Crear un nuevo ambiente
export const afaCrearAmbiente = async (req, res) => {
    try {
        const { afa_nombre, afa_descripcion, afa_sede } = req.body;

        if (!afa_nombre || !afa_descripcion || !afa_sede) {
            return afaRespuestaError(res, 'Nombre, descripción y sede son requeridos', 400);
        }

        const afaNuevoAmbiente = await afaPrisma.afa_ambientes.create({
            data: {
                nombre: afa_nombre,
                descripcion: afa_descripcion,
                sede: parseInt(afa_sede)
            },
            include: {
                afa_sede: true
            }
        });

        return afaRespuestaCreado(res, afaNuevoAmbiente, 'Ambiente creado exitosamente');
    } catch (error) {
        console.error('Error AFA al crear ambiente:', error);
        return afaRespuestaError(res, 'Error al crear ambiente', 500, error.message);
    }
};

// Actualizar un ambiente
export const afaActualizarAmbiente = async (req, res) => {
    try {
        const { afa_id } = req.params;
        const { afa_nombre, afa_descripcion, afa_sede } = req.body;

        const afaAmbienteExiste = await afaPrisma.afa_ambientes.findUnique({
            where: { id_ambiente_autonumerico: parseInt(afa_id) }
        });

        if (!afaAmbienteExiste) {
            return afaRespuestaNoEncontrado(res, `Ambiente con ID ${afa_id} no encontrado`);
        }

        const afaAmbienteActualizado = await afaPrisma.afa_ambientes.update({
            where: { id_ambiente_autonumerico: parseInt(afa_id) },
            data: {
                ...(afa_nombre && { nombre: afa_nombre }),
                ...(afa_descripcion && { descripcion: afa_descripcion }),
                ...(afa_sede && { sede: parseInt(afa_sede) })
            },
            include: {
                afa_sede: true
            }
        });

        return afaRespuestaExito(res, afaAmbienteActualizado, 'Ambiente actualizado exitosamente');
    } catch (error) {
        console.error('Error AFA al actualizar ambiente:', error);
        return afaRespuestaError(res, 'Error al actualizar ambiente', 500, error.message);
    }
};

// Eliminar un ambiente
export const afaEliminarAmbiente = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaAmbienteExiste = await afaPrisma.afa_ambientes.findUnique({
            where: { id_ambiente_autonumerico: parseInt(afa_id) }
        });

        if (!afaAmbienteExiste) {
            return afaRespuestaNoEncontrado(res, `Ambiente con ID ${afa_id} no encontrado`);
        }

        await afaPrisma.afa_ambientes.delete({
            where: { id_ambiente_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Ambiente eliminado exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar ambiente:', error);
        return afaRespuestaError(res, 'Error al eliminar ambiente', 500, error.message);
    }
};
