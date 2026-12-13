import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { buildApp } from '../src/app.js';
import { AppConfig } from '../src/config.js';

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

const config: AppConfig = {
    env: 'test',
    // a porta não importa, o supertest escolhe a dele
    port: 0,
    verifyToken: 'meu-token-secreto',
};
const app = buildApp(config);
const challenge: string = '1234567890';

const verify = (query: Record<string, string>) => request(app).get('/webhook').query(query);


describe('GET /webhook', () => {
    it('token certo: 200 e ecoa o challenge como texto puro', async () => {
        const res = await verify({
            'hub.mode': 'subscribe',
            'hub.verify_token': config.verifyToken,
            'hub.challenge': challenge,
        });

        expect(res.status).toBe(200);
        expect(res.text).toBe(challenge);
        expect(res.headers['content-type']).toMatch(/text\/plain/);
    });

    it('token errado: 403', async () => {
        const res = await verify({
            'hub.mode': 'subscribe',
            'hub.verify_token': 'token-errado',
            'hub.challenge': challenge,
        });

        expect(res.status).toBe(403);
    });

    it('hub.mode diferente de subscribe retorna: 403 ', async () => {
        const res = await verify({
            'hub.mode': 'unsubscribe',
            'hub.verify_token': config.verifyToken,
            'hub.challenge': challenge,
        });

        expect(res.status).toBe(403);
    });

    it('token errado e sem challenge: 403 (autenticação vem antes de validação)', async () => {
        const res = await verify({
            'hub.mode': 'subscribe',
            'hub.verify_token': 'token-errado',
        });
        expect(res.status).toBe(403);

    });

    it('token certo e sem challenge: 400 (challenge é obrigatório)', async () => {
        const res = await verify({
            'hub.mode': 'subscribe',
            'hub.verify_token': config.verifyToken,
        });
        expect(res.status).toBe(400);
    });

    it('challenge repetido na URL (vira array): 400', async () => {
        // URL montada à mão: é a forma de garantir que a chave chega repetida
        const res = await request(app).get(
        `/webhook?hub.mode=subscribe&hub.verify_token=${config.verifyToken}&hub.challenge=a&hub.challenge=b`,
        );

    expect(res.status).toBe(400);
  });

});