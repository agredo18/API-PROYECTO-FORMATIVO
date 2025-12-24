// Utilidades para respuestas estandarizadas de la API

export const afaRespuestaExito = (res, datos, mensaje = 'Operación exitosa', codigo = 200) => {
  return res.status(codigo).json({
    afa_status: 'success',
    afa_mensaje: mensaje,
    afa_datos: datos,
    afa_timestamp: new Date().toISOString()
  });
};

export const afaRespuestaError = (res, mensaje, codigo = 500, detalles = null) => {
  return res.status(codigo).json({
    afa_status: 'error',
    afa_mensaje: mensaje,
    afa_detalles: detalles,
    afa_timestamp: new Date().toISOString()
  });
};

export const afaRespuestaCreado = (res, datos, mensaje = 'Recurso creado exitosamente') => {
  return afaRespuestaExito(res, datos, mensaje, 201);
};

export const afaRespuestaNoEncontrado = (res, mensaje = 'Recurso no encontrado') => {
  return afaRespuestaError(res, mensaje, 404);
};