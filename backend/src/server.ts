import { createApp } from './app.js';
import { env } from './config/env.js';

const app = createApp();

app.listen(env.port, () => {
  console.log(
    `[Saint Roman API] Running on http://localhost:${env.port}${env.apiPrefix} (${env.nodeEnv})`,
  );
});
