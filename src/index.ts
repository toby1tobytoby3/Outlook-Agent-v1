import { createApp } from './app.js';
import { env } from './config/env.js';
import { verifyDatabaseConnection } from './db/client.js';
import { log } from './logger.js';

async function bootstrap() {
  await verifyDatabaseConnection();

  const app = createApp();
  app.listen(env.PORT, () => {
    log('info', 'HTTP server started', {
      port: env.PORT,
      baseUrl: env.BASE_URL
    });
  });
}

bootstrap().catch((error) => {
  log('error', 'Service failed to start', {
    error: error instanceof Error ? error.message : 'unknown_error'
  });
  process.exit(1);
});
