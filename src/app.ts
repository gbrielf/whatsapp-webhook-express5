// import express from 'express';

// const app = express();
// app.use(express.json());

// app.get('/hello', (_req, res) => {
//   res.send('Hello, World!');
// });

// // exporto app sem chamar app.listen() para que o supertest consiga subir o app numa porta efêmera só para o teste, e depois fechar a porta
// export default app;

import express, { Express, Request, Response } from 'express';

export interface AppConfig {
    webhookToken: string;
    port?: number;
}

export function buildApp(config: AppConfig): Express {
    const app: Express = express();

    app.get('/webhook', (_req: Request, res: Response) => {
      const mode = _req.query['hub.mode'];
      const token = _req.query['hub.verify_token'];
      const challenge = _req.query['hub.challenge'];
    
      if (mode === 'subscribe' && token === config.webhookToken){
        res.status(200).send(challenge);
        return;
      }
    
      res.sendStatus(403);
    });
    
    return app;
}

