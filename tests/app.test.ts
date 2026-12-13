import {describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { response } from 'express';

// describe('GET /hello', () => {
//     it('retorna 200 com "Hello, World!" em text/html', async () => {
//         // request(app) sobe o app numa porta efêmera só para o teste, e depois fecha a porta
//         const res = await request(app).get('/hello');

//         expect(res.status).toBe(200);
//         // res.send(string) define "text/html; charset=utf-8"
//         expect(res.headers['content-type']).toMatch(/text\/html/);
//         expect(res.text).toBe('Hello, World!');

//     });
//     it('retorna 404 para rota não existente', async () => {
//         // estilo encadeado do superteest: também funciona, desde que tenha o await
//         await request(app).get('/rota-nao-existente').expect(404);
//     });
// });
const token: string = 'meu-token-secreto';
const tokenErrado: string = 'meu-token-secreto-errado';
const challengeFicticio: string = '1234567890';

describe ('GET /webhook', () => {
    beforeEach(() => {
        process.env.GET_WEBHOOK_TOKEN = token;
    })

    it('retorna 200 quando o token está correto e o hub.challenge é fornecido como texto puro', async () => {

        const res = await request(app)
            .get('/webhook')
            .query({
            'hub.mode': 'subscribe',
            'hub.verify_token': token,
            'hub.challenge': challengeFicticio,
        });

        expect(res.status).toBe(200);
        expect(res.text).toBe(challengeFicticio);
    });
    it('retorna 403 se o verify_token estiver incorreto', async () => {
        const res = await request(app)
        .get('/webhook')
        .query({
            'hub.mode': 'subscribe',
            'hub.verify_token': tokenErrado,
            'hub.challenge': challengeFicticio,
        });
        expect(res.status).toBe(403);
    });
});