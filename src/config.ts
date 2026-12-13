
export interface AppConfig {
    env: string;
    port: number;
    webhookToken: string;
}

export function loadConfig(): AppConfig {

    const webhookToken = process.env.GET_WEBHOOK_TOKEN;

    // falha rápido se faltar o token obrigatório
    if (!webhookToken) {
        throw new Error('GET_WEBHOOK_TOKEN não definido no .env');
    }

    return Object.freeze({
        env: process.env.NODE_ENV || 'development',
        port: Number(process.env.PORT) || 3000,
        webhookToken,
    });
}