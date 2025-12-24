// Controlador de Departamentos - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todos los departamentos
export const afaObtenerDepartamentos = async (req, res) => {
    try {
        const afaDepartamentos = await afaPrisma.afa_departamentos.findMany({
            include: {
                afa_municipios: {
                    select: {
                        id_municipio_numerico: true,
                        nombre: true
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaDepartamentos, `Se encontraron ${afaDepartamentos.length} departamentos`);
    } catch (error) {
        console.error('Error AFA al obtener departamentos:', error);
        return afaRespuestaError(res, 'Error al obtener departamentos', 500, error.message);
    }
};

// Obtener un departamento por ID
export const afaObtenerDepartamentoPorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaDepartamento = await afaPrisma.afa_departamentos.findUnique({
            where: { id_departamento_autonumerico: parseInt(afa_id) },
            include: {
                afa_municipios: true
            }
        });

        if (!afaDepartamento) {
            return afaRespuestaNoEncontrado(res, `Departamento con ID ${afa_id} no encontrado`);
        }

        return afaRespuestaExito(res, afaDepartamento, 'Departamento encontrado');
    } catch (error) {
        console.error('Error AFA al obtener departamento:', error);
        return afaRespuestaError(res, 'Error al obtener departamento', 500, error.message);
    }
};

// Crear un nuevo departamento
export const afaCrearDepartamento = async (req, res) => {
    try {
        const { afa_nombre } = req.body;

        if (!afa_nombre) {
            return afaRespuestaError(res, 'El nombre es requerido', 400);
        }

        const afaNuevoDepartamento = await afaPrisma.afa_departamentos.create({
            data: {
                nombre: afa_nombre
            }
        });

        return afaRespuestaCreado(res, afaNuevoDepartamento, 'Departamento creado exitosamente');
    } catch (error) {
        console.error('Error AFA al crear departamento:', error);
        return afaRespuestaError(res, 'Error al crear departamento', 500, error.message);
    }
};

// Actualizar un departamento
export const afaActualizarDepartamento = async (req, res) => {
    try {
        const { afa_id } = req.params;
        const { afa_nombre } = req.body;

        const afaDepartamentoExiste = await afaPrisma.afa_departamentos.findUnique({
            where: { id_departamento_autonumerico: parseInt(afa_id) }
        });

        if (!afaDepartamentoExiste) {
            return afaRespuestaNoEncontrado(res, `Departamento con ID ${afa_id} no encontrado`);
        }

        const afaDepartamentoActualizado = await afaPrisma.afa_departamentos.update({
            where: { id_departamento_autonumerico: parseInt(afa_id) },
            data: {
                ...(afa_nombre && { nombre: afa_nombre })
            }
        });

        return afaRespuestaExito(res, afaDepartamentoActualizado, 'Departamento actualizado exitosamente');
    } catch (error) {
        console.error('Error AFA al actualizar departamento:', error);
        return afaRespuestaError(res, 'Error al actualizar departamento', 500, error.message);
    }
};

// Eliminar un departamento
export const afaEliminarDepartamento = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaDepartamentoExiste = await afaPrisma.afa_departamentos.findUnique({
            where: { id_departamento_autonumerico: parseInt(afa_id) }
        });

        if (!afaDepartamentoExiste) {
            return afaRespuestaNoEncontrado(res, `Departamento con ID ${afa_id} no encontrado`);
        }

        await afaPrisma.afa_departamentos.delete({
            where: { id_departamento_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Departamento eliminado exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar departamento:', error);
        return afaRespuestaError(res, 'Error al eliminar departamento', 500, error.message);
    }
};
