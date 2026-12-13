import express from 'express';

const app = express();
app.use(express.json());

app.get('/hello', (_req, res) => {
  res.send('Hello, World!');
});

// exporto app sem chamar app.listen() para que o supertest consiga subir o app numa porta efêmera só para o teste, e depois fechar a porta
export default app;