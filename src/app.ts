// import express from 'express';

// const app = express();
// app.use(express.json());

// app.get('/hello', (_req, res) => {
//   res.send('Hello, World!');
// });

// // exporto app sem chamar app.listen() para que o supertest consiga subir o app numa porta efêmera só para o teste, e depois fechar a porta
// export default app;

import express, { Express, Request, Response } from 'express';
import { AppConfig } from './config.js';

export function buildApp(config: AppConfig): Express {
    const app: Express = express();

    app.get('/webhook', (_req: Request, res: Response<string>) => {
      const mode = _req.query['hub.mode'];
      const token = _req.query['hub.verify_token'];
      const challenge = _req.query['hub.challenge'];
      
      if (mode !== 'subscribe' || token !== config.verifyToken){
        res.sendStatus(403);
        return;
      }
      if (typeof challenge !== 'string' || challenge.length === 0){
        res.sendStatus(400);
        return;
      }

      res.type('text/plain').send(challenge);
    
    });
    
    return app;
}

