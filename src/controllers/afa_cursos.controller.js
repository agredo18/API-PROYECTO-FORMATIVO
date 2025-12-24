

import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

export const afaObtenerCursos = async (req, res) => {
  try {
    const { afa_programa, afa_area } = req.query;

    const afaFiltros = {};
    if (afa_programa) afaFiltros.programa = parseInt(afa_programa);
    if (afa_area) afaFiltros.area = parseInt(afa_area);

    const afaCursos = await afaPrisma.afa_cursos.findMany({
      where: afaFiltros,
      include: {
        afa_programa: true,
        afa_area: true,
        afa_matriculas: {
          include: {
            afa_persona: {
              select: {
                nombre: true,
                correo: true
              }
            }
          }
        }
      },
      orderBy: {
        fecha_inicio: 'desc'
      }
    });

    return afaRespuestaExito(res, afaCursos, `Se encontraron ${afaCursos.length} cursos`);
  } catch (error) {
    console.error('Error AFA al obtener cursos:', error);
    return afaRespuestaError(res, 'Error al obtener cursos', 500, error.message);
  }
};

// Obtener un curso por ID
export const afaObtenerCursoPorId = async (req, res) => {
  try {
    const { afa_id } = req.params;

    const afaCurso = await afaPrisma.afa_cursos.findUnique({
      where: { id_curso_autonumerico: parseInt(afa_id) },
      include: {
        afa_programa: true,
        afa_area: true,
        afa_matriculas: {
          include: {
            afa_persona: true
          }
        }
      }
    });

    if (!afaCurso) {
      return afaRespuestaNoEncontrado(res, `Curso con ID ${afa_id} no encontrado`);
    }

    return afaRespuestaExito(res, afaCurso, 'Curso encontrado');
  } catch (error) {
    console.error('Error AFA al obtener curso:', error);
    return afaRespuestaError(res, 'Error al obtener curso', 500, error.message);
  }
};

// Crear un nuevo curso
export const afaCrearCurso = async (req, res) => {
  try {
    const {
      afa_codigo,
      afa_fecha_inicio,
      afa_fecha_fin,
      afa_fecha_tentativa,
      afa_area,
      afa_programa,
      afa_lider
    } = req.body;

    // Validar campos requeridos
    if (!afa_codigo || !afa_fecha_inicio || !afa_fecha_fin || !afa_area || !afa_programa || !afa_lider) {
      return afaRespuestaError(res, 'Todos los campos son requeridos', 400);
    }

    const afaNuevoCurso = await afaPrisma.afa_cursos.create({
      data: {
        codigo: afa_codigo,
        fecha_inicio: new Date(afa_fecha_inicio),
        fecha_fin: new Date(afa_fecha_fin),
        fecha_tentativa: new Date(afa_fecha_tentativa),
        area: parseInt(afa_area),
        programa: parseInt(afa_programa),
        lider: parseInt(afa_lider)
      },
      include: {
        afa_programa: true,
        afa_area: true
      }
    });

    return afaRespuestaCreado(res, afaNuevoCurso, 'Curso creado exitosamente');
  } catch (error) {
    console.error('Error AFA al crear curso:', error);
    return afaRespuestaError(res, 'Error al crear curso', 500, error.message);
  }
};

// Actualizar un curso
export const afaActualizarCurso = async (req, res) => {
  try {
    const { afa_id } = req.params;
    const {
      afa_codigo,
      afa_fecha_inicio,
      afa_fecha_fin,
      afa_fecha_tentativa,
      afa_area,
      afa_programa,
      afa_lider
    } = req.body;

    const afaCursoExiste = await afaPrisma.afa_cursos.findUnique({
      where: { id_curso_autonumerico: parseInt(afa_id) }
    });

    if (!afaCursoExiste) {
      return afaRespuestaNoEncontrado(res, `Curso con ID ${afa_id} no encontrado`);
    }

    const afaCursoActualizado = await afaPrisma.afa_cursos.update({
      where: { id_curso_autonumerico: parseInt(afa_id) },
      data: {
        ...(afa_codigo && { codigo: afa_codigo }),
        ...(afa_fecha_inicio && { fecha_inicio: new Date(afa_fecha_inicio) }),
        ...(afa_fecha_fin && { fecha_fin: new Date(afa_fecha_fin) }),
        ...(afa_fecha_tentativa && { fecha_tentativa: new Date(afa_fecha_tentativa) }),
        ...(afa_area && { area: parseInt(afa_area) }),
        ...(afa_programa && { programa: parseInt(afa_programa) }),
        ...(afa_lider && { lider: parseInt(afa_lider) })
      },
      include: {
        afa_programa: true,
        afa_area: true
      }
    });

    return afaRespuestaExito(res, afaCursoActualizado, 'Curso actualizado exitosamente');
  } catch (error) {
    console.error('Error AFA al actualizar curso:', error);
    return afaRespuestaError(res, 'Error al actualizar curso', 500, error.message);
  }
};


export const afaEliminarCurso = async (req, res) => {
  try {
    const { afa_id } = req.params;

    const afaCursoExiste = await afaPrisma.afa_cursos.findUnique({
      where: { id_curso_autonumerico: parseInt(afa_id) }
    });

    if (!afaCursoExiste) {
      return afaRespuestaNoEncontrado(res, `Curso con ID ${afa_id} no encontrado`);
    }

    await afaPrisma.afa_cursos.delete({
      where: { id_curso_autonumerico: parseInt(afa_id) }
    });

    return afaRespuestaExito(res, null, 'Curso eliminado exitosamente');
  } catch (error) {
    console.error('Error AFA al eliminar curso:', error);
    return afaRespuestaError(res, 'Error al eliminar curso', 500, error.message);
  }
};