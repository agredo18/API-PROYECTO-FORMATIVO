import 'dotenv/config';
import afaApp from './app.js';

const AFA_PORT = process.env.PORT || 3000;

const afaServidor = afaApp.listen(AFA_PORT, () => {
  console.log('\n' + '='.repeat(60));
  console.log('API REST SENA - ANDRE FELIPE AGREDO (AFA)');
  console.log('='.repeat(60));
  console.log(`Servidor corriendo en: http://localhost:${AFA_PORT}`);
  console.log(`Documentación Swagger: http://localhost:${AFA_PORT}/afa/docs`);
  console.log(`Endpoints protegidos con JWT`);
  console.log('='.repeat(60) + '\n');
});

process.on('SIGTERM', () => {
  console.log('SIGTERM recibido. Cerrando servidor AFA...');
  afaServidor.close(() => {
    console.log('Servidor AFA cerrado correctamente');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\nSIGINT recibido. Cerrando servidor AFA...');
  afaServidor.close(() => {
    console.log('Servidor AFA cerrado correctamente');
    process.exit(0);
  });
});

export default afaServidor;