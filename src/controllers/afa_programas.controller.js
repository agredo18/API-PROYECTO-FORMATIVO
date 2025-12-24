// Controlador de Programas - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todos los programas
export const afaObtenerProgramas = async (req, res) => {
    try {
        const afaProgramas = await afaPrisma.afa_programas.findMany({
            include: {
                afa_cursos: {
                    select: {
                        id_curso_autonumerico: true,
                        codigo: true,
                        fecha_inicio: true,
                        fecha_fin: true
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaProgramas, `Se encontraron ${afaProgramas.length} programas`);
    } catch (error) {
        console.error('Error AFA al obtener programas:', error);
        return afaRespuestaError(res, 'Error al obtener programas', 500, error.message);
    }
};

// Obtener un programa por ID
export const afaObtenerProgramaPorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaPrograma = await afaPrisma.afa_programas.findUnique({
            where: { id_programa_autonumerico: parseInt(afa_id) },
            include: {
                afa_cursos: {
                    include: {
                        afa_area: true,
                        afa_matriculas: true
                    }
                }
            }
        });

        if (!afaPrograma) {
            return afaRespuestaNoEncontrado(res, `Programa con ID ${afa_id} no encontrado`);
        }

        return afaRespuestaExito(res, afaPrograma, 'Programa encontrado');
    } catch (error) {
        console.error('Error AFA al obtener programa:', error);
        return afaRespuestaError(res, 'Error al obtener programa', 500, error.message);
    }
};

// Crear un nuevo programa
export const afaCrearPrograma = async (req, res) => {
    try {
        const { afa_nombre, afa_sigla } = req.body;

        if (!afa_nombre || !afa_sigla) {
            return afaRespuestaError(res, 'Nombre y sigla son requeridos', 400);
        }

        const afaNuevoPrograma = await afaPrisma.afa_programas.create({
            data: {
                nombre: afa_nombre,
                sigla: afa_sigla
            }
        });

        return afaRespuestaCreado(res, afaNuevoPrograma, 'Programa creado exitosamente');
    } catch (error) {
        console.error('Error AFA al crear programa:', error);
        return afaRespuestaError(res, 'Error al crear programa', 500, error.message);
    }
};

// Actualizar un programa
export const afaActualizarPrograma = async (req, res) => {
    try {
        const { afa_id } = req.params;
        const { afa_nombre, afa_sigla } = req.body;

        const afaProgramaExiste = await afaPrisma.afa_programas.findUnique({
            where: { id_programa_autonumerico: parseInt(afa_id) }
        });

        if (!afaProgramaExiste) {
            return afaRespuestaNoEncontrado(res, `Programa con ID ${afa_id} no encontrado`);
        }

        const afaProgramaActualizado = await afaPrisma.afa_programas.update({
            where: { id_programa_autonumerico: parseInt(afa_id) },
            data: {
                ...(afa_nombre && { nombre: afa_nombre }),
                ...(afa_sigla && { sigla: afa_sigla })
            }
        });

        return afaRespuestaExito(res, afaProgramaActualizado, 'Programa actualizado exitosamente');
    } catch (error) {
        console.error('Error AFA al actualizar programa:', error);
        return afaRespuestaError(res, 'Error al actualizar programa', 500, error.message);
    }
};

// Eliminar un programa
export const afaEliminarPrograma = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaProgramaExiste = await afaPrisma.afa_programas.findUnique({
            where: { id_programa_autonumerico: parseInt(afa_id) }
        });

        if (!afaProgramaExiste) {
            return afaRespuestaNoEncontrado(res, `Programa con ID ${afa_id} no encontrado`);
        }

        await afaPrisma.afa_programas.delete({
            where: { id_programa_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Programa eliminado exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar programa:', error);
        return afaRespuestaError(res, 'Error al eliminar programa', 500, error.message);
    }
};
