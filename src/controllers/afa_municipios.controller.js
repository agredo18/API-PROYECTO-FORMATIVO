// Controlador de Municipios - Andre Felipe Agredo
import afaPrisma from '../config/prisma.js';
import { afaRespuestaExito, afaRespuestaError, afaRespuestaCreado, afaRespuestaNoEncontrado } from '../utils/afa_response.js';

// Obtener todos los municipios
export const afaObtenerMunicipios = async (req, res) => {
    try {
        const { afa_departamento } = req.query;

        const afaFiltros = {};
        if (afa_departamento) afaFiltros.departamento_numerico = parseInt(afa_departamento);

        const afaMunicipios = await afaPrisma.afa_municipios.findMany({
            where: afaFiltros,
            include: {
                afa_departamento: {
                    select: {
                        nombre: true
                    }
                }
            }
        });

        return afaRespuestaExito(res, afaMunicipios, `Se encontraron ${afaMunicipios.length} municipios`);
    } catch (error) {
        console.error('Error AFA al obtener municipios:', error);
        return afaRespuestaError(res, 'Error al obtener municipios', 500, error.message);
    }
};

// Obtener un municipio por ID
export const afaObtenerMunicipioPorId = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaMunicipio = await afaPrisma.afa_municipios.findUnique({
            where: { id_municipio_numerico: parseInt(afa_id) },
            include: {
                afa_departamento: true,
                afa_personas: {
                    select: {
                        id_persona_autonumerico: true,
                        nombre: true,
                        correo: true
                    }
                }
            }
        });

        if (!afaMunicipio) {
            return afaRespuestaNoEncontrado(res, `Municipio con ID ${afa_id} no encontrado`);
        }

        return afaRespuestaExito(res, afaMunicipio, 'Municipio encontrado');
    } catch (error) {
        console.error('Error AFA al obtener municipio:', error);
        return afaRespuestaError(res, 'Error al obtener municipio', 500, error.message);
    }
};

// Crear un nuevo municipio
export const afaCrearMunicipio = async (req, res) => {
    try {
        const { afa_nombre, afa_departamento_numerico } = req.body;

        if (!afa_nombre || !afa_departamento_numerico) {
            return afaRespuestaError(res, 'Nombre y departamento son requeridos', 400);
        }

        const afaNuevoMunicipio = await afaPrisma.afa_municipios.create({
            data: {
                nombre: afa_nombre,
                departamento_numerico: parseInt(afa_departamento_numerico)
            },
            include: {
                afa_departamento: true
            }
        });

        return afaRespuestaCreado(res, afaNuevoMunicipio, 'Municipio creado exitosamente');
    } catch (error) {
        console.error('Error AFA al crear municipio:', error);
        return afaRespuestaError(res, 'Error al crear municipio', 500, error.message);
    }
};

// Actualizar un municipio
export const afaActualizarMunicipio = async (req, res) => {
    try {
        const { afa_id } = req.params;
        const { afa_nombre, afa_departamento_numerico } = req.body;

        const afaMunicipioExiste = await afaPrisma.afa_municipios.findUnique({
            where: { id_municipio_numerico: parseInt(afa_id) }
        });

        if (!afaMunicipioExiste) {
            return afaRespuestaNoEncontrado(res, `Municipio con ID ${afa_id} no encontrado`);
        }

        const afaMunicipioActualizado = await afaPrisma.afa_municipios.update({
            where: { id_municipio_numerico: parseInt(afa_id) },
            data: {
                ...(afa_nombre && { nombre: afa_nombre }),
                ...(afa_departamento_numerico && { departamento_numerico: parseInt(afa_departamento_numerico) })
            },
            include: {
                afa_departamento: true
            }
        });

        return afaRespuestaExito(res, afaMunicipioActualizado, 'Municipio actualizado exitosamente');
    } catch (error) {
        console.error('Error AFA al actualizar municipio:', error);
        return afaRespuestaError(res, 'Error al actualizar municipio', 500, error.message);
    }
};

// Eliminar un municipio
export const afaEliminarMunicipio = async (req, res) => {
    try {
        const { afa_id } = req.params;

        const afaMunicipioExiste = await afaPrisma.afa_municipios.findUnique({
            where: { id_municipio_numerico: parseInt(afa_id) }
        });

        if (!afaMunicipioExiste) {
            return afaRespuestaNoEncontrado(res, `Municipio con ID ${afa_id} no encontrado`);
        }

        await afaPrisma.afa_municipios.delete({
            where: { id_municipio_numerico: parseInt(afa_id) }
        });

        return afaRespuestaExito(res, null, 'Municipio eliminado exitosamente');
    } catch (error) {
        console.error('Error AFA al eliminar municipio:', error);
        return afaRespuestaError(res, 'Error al eliminar municipio', 500, error.message);
    }
};
