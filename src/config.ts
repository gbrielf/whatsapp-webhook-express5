type Env = 'development' | 'production' | 'test';

export interface AppConfig {
    readonly env: Env;
    readonly port: number;
    readonly verifyToken: string;
}

// Se manter env, vale tipar com os valores possíveis, em vez de qualquer string
function parseEnv(raw: string | undefined): Env {
    const value = raw ?? 'development';
    if (value !== 'development' && value !== 'production' && value !== 'test') {
        throw new Error(`NODE_ENV inválido: ${value}`);
    }
    return value;
}

function parsePort(raw: string | undefined): number {
    if(raw === undefined) return 3000;
    const port = Number(raw);
    if (Number.isNaN(port) || port < 1 || port > 65535) {
        throw new Error(`PORT inválido: ${raw}`);
    }
    return port;
}

function required(name: string): string{
    const value = process.env[name];
    if (!value) {
        throw new Error(`${name} não definido no .env`);
    }
    return value;
}

export function loadConfig(): AppConfig {
    return Object.freeze({
        env: parseEnv(process.env.NODE_ENV),
        port: parsePort(process.env.PORT),
        verifyToken: required('GET_WEBHOOK_TOKEN'),
    });
}