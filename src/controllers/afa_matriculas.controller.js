// Controlador de Matrículas - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todas las matrículas
export const afaObtenerMatriculas = async (req, res) => {
    try {
        const { afa_curso, afa_persona } = req.query;

        const afaFiltros = {};
        if (afa_curso) afaFiltros.curso = parseInt(afa_curso);
        if (afa_persona) afaFiltros.persona = parseInt(afa_persona);

        const afaMatriculas = await afaPrisma.afa_matriculas.findMany({
            where: afaFiltros,
            include: {
                afa_persona: {
                    select: {
                        nombre: true,
                        correo: true,
                        telefono: true,
                        estado: true
                    }
                },
                afa_curso: {
                    select: {
                        codigo: true,
                        fecha_inicio: true,
                        fecha_fin: true,
                        afa_programa: {
                            select: {
                                nombre: true,
                                sigla: true
                            }
                        }
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaMatriculas, `Se encontraron ${afaMatriculas.length} matrículas`);
    } catch (error) {
        console.error('Error AFA al obtener matrículas:', error);
        return afaRespuestaError(res, 'Error al obtener matrículas', 500, error.message);
    }
};

// Obtener una matrícula por ID
export const afaObtenerMatriculaPorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaMatricula = await afaPrisma.afa_matriculas.findUnique({
            where: { id_matricula_autonumerico: parseInt(afa_id) },
            include: {
                afa_persona: true,
                afa_curso: {
                    include: {
                        afa_programa: true,
                        afa_area: true
                    }
                }
            }
        });

        if (!afaMatricula) {
            return afaRespuestaNoEncontrado(res, `Matrícula con ID ${afa_id} no encontrada`);
        }

        return afaRespuestaExito(res, afaMatricula, 'Matrícula encontrada');
    } catch (error) {
        console.error('Error AFA al obtener matrícula:', error);
        return afaRespuestaError(res, 'Error al obtener matrícula', 500, error.message);
    }
};

// Crear una nueva matrícula
export const afaCrearMatricula = async (req, res) => {
    try {
        const { afa_persona, afa_curso } = req.body;

        if (!afa_persona || !afa_curso) {
            return afaRespuestaError(res, 'Persona y curso son requeridos', 400);
        }

        // Verificar si ya existe la matrícula
        const afaMatriculaExistente = await afaPrisma.afa_matriculas.findFirst({
            where: {
                persona: parseInt(afa_persona),
                curso: parseInt(afa_curso)
            }
        });

        if (afaMatriculaExistente) {
            return afaRespuestaError(res, 'La persona ya está matriculada en este curso', 409);
        }

        const afaNuevaMatricula = await afaPrisma.afa_matriculas.create({
            data: {
                persona: parseInt(afa_persona),
                curso: parseInt(afa_curso)
            },
            include: {
                afa_persona: true,
                afa_curso: {
                    include: {
                        afa_programa: true
                    }
                }
            }
        });

        return afaRespuestaCreado(res, afaNuevaMatricula, 'Matrícula creada exitosamente');
    } catch (error) {
        console.error('Error AFA al crear matrícula:', error);
        return afaRespuestaError(res, 'Error al crear matrícula', 500, error.message);
    }
};

// Eliminar una matrícula
export const afaEliminarMatricula = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaMatriculaExiste = await afaPrisma.afa_matriculas.findUnique({
            where: { id_matricula_autonumerico: parseInt(afa_id) }
        });

        if (!afaMatriculaExiste) {
            return afaRespuestaNoEncontrado(res, `Matrícula con ID ${afa_id} no encontrada`);
        }

        await afaPrisma.afa_matriculas.delete({
            where: { id_matricula_autonumerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Matrícula eliminada exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar matrícula:', error);
        return afaRespuestaError(res, 'Error al eliminar matrícula', 500, error.message);
    }
};
