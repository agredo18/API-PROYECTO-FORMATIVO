// Controlador de Personas - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todas las personas
export const afaObtenerPersonas = async (req, res) => {
  try {
    const { afa_estado, afa_municipio } = req.query;

    const afaFiltros = {};
    if (afa_estado) afaFiltros.estado = afa_estado;
    if (afa_municipio) afaFiltros.municipio = parseInt(afa_municipio);

    const afaPersonas = await afaPrisma.afa_personas.findMany({
      where: afaFiltros,
      include: {
        afa_matriculas: {
          include: {
            afa_curso: {
              select: {
                codigo: true,
                afa_programa: {
                  select: {
                    nombre: true
                  }
                }
              }
            }
          }
        }
      }
    });

    return afaRespuestaExito(res, afaPersonas, `Se encontraron ${afaPersonas.length} personas`);
  } catch (error) {
    console.error('Error AFA al obtener personas:', error);
    return afaRespuestaError(res, 'Error al obtener personas', 500, error.message);
  }
};

// Obtener una persona por ID
export const afaObtenerPersonaPorId = async (req, res) => {
  try {
    const { afa_id } = req.params;

    const afaPersona = await afaPrisma.afa_personas.findUnique({
      where: { id_persona_autonumerico: parseInt(afa_id) },
      include: {
        afa_matriculas: {
          include: {
            afa_curso: {
              include: {
                afa_programa: true,
                afa_area: true
              }
            }
          }
        }
      }
    });

    if (!afaPersona) {
      return afaRespuestaNoEncontrado(res, `Persona con ID ${afa_id} no encontrada`);
    }

    return afaRespuestaExito(res, afaPersona, 'Persona encontrada');
  } catch (error) {
    console.error('Error AFA al obtener persona:', error);
    return afaRespuestaError(res, 'Error al obtener persona', 500, error.message);
  }
};

// Crear una nueva persona
export const afaCrearPersona = async (req, res) => {
  try {
    const {
      afa_nombre,
      afa_telefono,
      afa_direccion,
      afa_correo,
      afa_genero,
      afa_municipio,
      afa_cargo,
      afa_estado
    } = req.body;

    // Validar campos requeridos
    if (!afa_nombre || !afa_correo || !afa_municipio) {
      return afaRespuestaError(res, 'Nombre, correo y municipio son requeridos', 400);
    }

    const afaNuevaPersona = await afaPrisma.afa_personas.create({
      data: {
        nombre: afa_nombre,
        telefono: afa_telefono || '',
        direccion: afa_direccion || '',
        correo: afa_correo,
        genero: afa_genero || 'No especificado',
        municipio: parseInt(afa_municipio),
        cargo: afa_cargo || 'Sin cargo',
        estado: afa_estado || 'Activo'
      }
    });

    return afaRespuestaCreado(res, afaNuevaPersona, 'Persona creada exitosamente');
  } catch (error) {
    console.error('Error AFA al crear persona:', error);
    return afaRespuestaError(res, 'Error al crear persona', 500, error.message);
  }
};

// Actualizar una persona
export const afaActualizarPersona = async (req, res) => {
  try {
    const { afa_id } = req.params;
    const {
      afa_nombre,
      afa_telefono,
      afa_direccion,
      afa_correo,
      afa_genero,
      afa_municipio,
      afa_cargo,
      afa_estado
    } = req.body;

    const afaPersonaExiste = await afaPrisma.afa_personas.findUnique({
      where: { id_persona_autonumerico: parseInt(afa_id) }
    });

    if (!afaPersonaExiste) {
      return afaRespuestaNoEncontrado(res, `Persona con ID ${afa_id} no encontrada`);
    }

    const afaPersonaActualizada = await afaPrisma.afa_personas.update({
      where: { id_persona_autonumerico: parseInt(afa_id) },
      data: {
        ...(afa_nombre && { nombre: afa_nombre }),
        ...(afa_telefono && { telefono: afa_telefono }),
        ...(afa_direccion && { direccion: afa_direccion }),
        ...(afa_correo && { correo: afa_correo }),
        ...(afa_genero && { genero: afa_genero }),
        ...(afa_municipio && { municipio: parseInt(afa_municipio) }),
        ...(afa_cargo && { cargo: afa_cargo }),
        ...(afa_estado && { estado: afa_estado })
      }
    });

    return afaRespuestaExito(res, afaPersonaActualizada, 'Persona actualizada exitosamente');
  } catch (error) {
    console.error('Error AFA al actualizar persona:', error);
    return afaRespuestaError(res, 'Error al actualizar persona', 500, error.message);
  }
};

// Eliminar una persona
export const afaEliminarPersona = async (req, res) => {
  try {
    const { afa_id } = req.params;

    const afaPersonaExiste = await afaPrisma.afa_personas.findUnique({
      where: { id_persona_autonumerico: parseInt(afa_id) }
    });

    if (!afaPersonaExiste) {
      return afaRespuestaNoEncontrado(res, `Persona con ID ${afa_id} no encontrada`);
    }

    await afaPrisma.afa_personas.delete({
      where: { id_persona_autonumerico: parseInt(afa_id) }
    });

    return afaRespuestaExito(res, null, 'Persona eliminada exitosamente');
  } catch (error) {
    console.error('Error AFA al eliminar persona:', error);
    return afaRespuestaError(res, 'Error al eliminar persona', 500, error.message);
  }
};