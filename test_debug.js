console.log('Starting debug...');
try {
    const prisma = await import('./src/config/prisma.js');
    console.log('Prisma imported');
} catch (e) {
    console.error('Error importing prisma:', e);
}

try {
    const app = await import('./app.js');
    console.log('App imported');
} catch (e) {
    console.error('Error importing app:', e);
}
