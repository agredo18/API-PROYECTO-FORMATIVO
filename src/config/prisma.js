import { PrismaClient } from '@prisma/client';

const afaPrisma = new PrismaClient({
  log: ['query', 'info', 'warn', 'error'],
});

afaPrisma.$connect()
  .then(() => {
    console.log('AFA: Conectado a la base de datos MySQL');
  })
  .catch((error) => {
    console.error('AFA: Error al conectar con la base de datos:', error);
    process.exit(1);
  });

export default afaPrisma;