// Controlador de Módulos - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todos los módulos
export const afaObtenerModulos = async (req, res) => {
    try {
        const { afa_aplicativo } = req.query;

        const afaFiltros = {};
        if (afa_aplicativo) afaFiltros.aplicativo_numerico = parseInt(afa_aplicativo);

        const afaModulos = await afaPrisma.afa_modulos.findMany({
            where: afaFiltros,
            include: {
                afa_servicios: {
                    select: {
                        id_servicio_autonumerico: true,
                        nombre: true,
                        url: true
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaModulos, `Se encontraron ${afaModulos.length} módulos`);
    } catch (error) {
        console.error('Error AFA al obtener módulos:', error);
        return afaRespuestaError(res, 'Error al obtener módulos', 500, error.message);
    }
};

// Obtener un módulo por ID
export const afaObtenerModuloPorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaModulo = await afaPrisma.afa_modulos.findUnique({
            where: { id_modulo_autonumerico: parseInt(afa_id) },
            include: {
                afa_servicios: true
            }
        });

        if (!afaModulo) {
            return afaRespuestaNoEncontrado(res, `Módulo con ID ${afa_id} no encontrado`);
        }

        return afaRespuestaExito(res, afaModulo, 'Módulo encontrado');
    } catch (error) {
        console.error('Error AFA al obtener módulo:', error);
        return afaRespuestaError(res, 'Error al obtener módulo', 500, error.message);
    }
};

// Crear un nuevo módulo
export const afaCrearModulo = async (req, res) => {
    try {
        const { afa_aplicativo_numerico, afa_modulo } = req.body;

        if (!afa_aplicativo_numerico || !afa_modulo) {
            return afaRespuestaError(res, 'Aplicativo y nombre del módulo son requeridos', 400);
        }

        const afaNuevoModulo = await afaPrisma.afa_modulos.create({
            data: {
                aplicativo_numerico: parseInt(afa_aplicativo_numerico),
                modulo: afa_modulo
            }
        });

        return afaRespuestaCreado(res, afaNuevoModulo, 'Módulo creado exitosamente');
    } catch (error) {
        console.error('Error AFA al crear módulo:', error);
        return afaRespuestaError(res, 'Error al crear módulo', 500, error.message);
    }
};

// Actualizar un módulo
export const afaActualizarModulo = async (req, res) => {
    try {
        const { afa_id } = req.params;
        const { afa_aplicativo_numerico, afa_modulo } = req.body;

        const afaModuloExiste = await afaPrisma.afa_modulos.findUnique({
            where: { id_modulo_autonumerico: parseInt(afa_id) }
        });

        if (!afaModuloExiste) {
            return afaRespuestaNoEncontrado(res, `Módulo con ID ${afa_id} no encontrado`);
        }

        const afaModuloActualizado = await afaPrisma.afa_modulos.update({
            where: { id_modulo_autonumerico: parseInt(afa_id) },
            data: {
                ...(afa_aplicativo_numerico && { aplicativo_numerico: parseInt(afa_aplicativo_numerico) }),
                ...(afa_modulo && { modulo: afa_modulo })
            }
        });

        return afaRespuestaExito(res, afaModuloActualizado, 'Módulo actualizado exitosamente');
    } catch (error) {
        console.error('Error AFA al actualizar módulo:', error);
        return afaRespuestaError(res, 'Error al actualizar módulo', 500, error.message);
    }
};

// Eliminar un módulo
export const afaEliminarModulo = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaModuloExiste = await afaPrisma.afa_modulos.findUnique({
            where: { id_modulo_autonumerico: parseInt(afa_id) }
        });

        if (!afaModuloExiste) {
            return afaRespuestaNoEncontrado(res, `Módulo con ID ${afa_id} no encontrado`);
        }

        await afaPrisma.afa_modulos.delete({
            where: { id_modulo_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Módulo eliminado exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar módulo:', error);
        return afaRespuestaError(res, 'Error al eliminar módulo', 500, error.message);
    }
};
