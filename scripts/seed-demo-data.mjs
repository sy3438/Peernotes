import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const seedModule = await server.ssrLoadModule('/src/services/seedService.ts');
  const result = await seedModule.seedDemonstrationData();
  console.log('Demonstration seed finished without deleting existing records.');
  console.log(result);
} finally {
  await server.close();
}
