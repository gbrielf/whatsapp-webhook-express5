import {describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

describe('GET /hello', () => {
    it('retorna 200 com "Hello, World!" em text/html', async () => {
        // request(app) sobe o app numa porta efêmera só para o teste, e depois fecha a porta
        const res = await request(app).get('/hello');

        expect(res.status).toBe(200);
        // res.send(string) define "text/html; charset=utf-8"
        expect(res.headers['content-type']).toMatch(/text\/html/);
        expect(res.text).toBe('Hello, World!');

    });
    it('retorna 404 para rota não existente', async () => {
        // estilo encadeado do superteest: também funciona, desde que tenha o await
        await request(app).get('/rota-nao-existente').expect(404);
    });
});