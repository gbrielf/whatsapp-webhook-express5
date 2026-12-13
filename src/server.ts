import { loadConfig } from './config.js';
import { buildApp } from './app.js';

const config = loadConfig();
const app = buildApp(config);

// com isso o SuperTest importa o app(sem abrir 3000) e tanto o teste 200 quanro o 403 vão passar
app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});