// Controlador de Aplicativos - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todos los aplicativos
export const afaObtenerAplicativos = async (req, res) => {
    try {
        const afaAplicativos = await afaPrisma.afa_aplicativos.findMany({
            include: {
                afa_usuarios: {
                    select: {
                        id_usuario_autonumerico: true,
                        persona: true
                    }
                },
                afa_roles: {
                    select: {
                        id_rol_autonumerico: true,
                        nombre: true
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaAplicativos, `Se encontraron ${afaAplicativos.length} aplicativos`);
    } catch (error) {
        console.error('Error AFA al obtener aplicativos:', error);
        return afaRespuestaError(res, 'Error al obtener aplicativos', 500, error.message);
    }
};

// Obtener un aplicativo por ID
export const afaObtenerAplicativoPorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaAplicativo = await afaPrisma.afa_aplicativos.findUnique({
            where: { id_aplicativo_autonumerico: parseInt(afa_id) },
            include: {
                afa_usuarios: true,
                afa_roles: true
            }
        });

        if (!afaAplicativo) {
            return afaRespuestaNoEncontrado(res, `Aplicativo con ID ${afa_id} no encontrado`);
        }

        return afaRespuestaExito(res, afaAplicativo, 'Aplicativo encontrado');
    } catch (error) {
        console.error('Error AFA al obtener aplicativo:', error);
        return afaRespuestaError(res, 'Error al obtener aplicativo', 500, error.message);
    }
};

// Crear un nuevo aplicativo
export const afaCrearAplicativo = async (req, res) => {
    try {
        const { afa_nombre } = req.body;

        if (!afa_nombre) {
            return afaRespuestaError(res, 'El nombre es requerido', 400);
        }

        const afaNuevoAplicativo = await afaPrisma.afa_aplicativos.create({
            data: {
                nombre: afa_nombre
            }
        });

        return afaRespuestaCreado(res, afaNuevoAplicativo, 'Aplicativo creado exitosamente');
    } catch (error) {
        console.error('Error AFA al crear aplicativo:', error);
        return afaRespuestaError(res, 'Error al crear aplicativo', 500, error.message);
    }
};

// Actualizar un aplicativo
export const afaActualizarAplicativo = async (req, res) => {
    try {
        const { afa_id } = req.params;
        const { afa_nombre } = req.body;

        const afaAplicativoExiste = await afaPrisma.afa_aplicativos.findUnique({
            where: { id_aplicativo_autonumerico: parseInt(afa_id) }
        });

        if (!afaAplicativoExiste) {
            return afaRespuestaNoEncontrado(res, `Aplicativo con ID ${afa_id} no encontrado`);
        }

        const afaAplicativoActualizado = await afaPrisma.afa_aplicativos.update({
            where: { id_aplicativo_autonumerico: parseInt(afa_id) },
            data: {
                ...(afa_nombre && { nombre: afa_nombre })
            }
        });

        return afaRespuestaExito(res, afaAplicativoActualizado, 'Aplicativo actualizado exitosamente');
    } catch (error) {
        console.error('Error AFA al actualizar aplicativo:', error);
        return afaRespuestaError(res, 'Error al actualizar aplicativo', 500, error.message);
    }
};

// Eliminar un aplicativo
export const afaEliminarAplicativo = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaAplicativoExiste = await afaPrisma.afa_aplicativos.findUnique({
            where: { id_aplicativo_autonumerico: parseInt(afa_id) }
        });

        if (!afaAplicativoExiste) {
            return afaRespuestaNoEncontrado(res, `Aplicativo con ID ${afa_id} no encontrado`);
        }

        await afaPrisma.afa_aplicativos.delete({
            where: { id_aplicativo_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Aplicativo eliminado exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar aplicativo:', error);
        return afaRespuestaError(res, 'Error al eliminar aplicativo', 500, error.message);
    }
};
