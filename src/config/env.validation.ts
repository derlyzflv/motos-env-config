import Joi from 'joi';
export type NodeEnv = 'development' | 'production' | 'test';
export type Currency = 'BOB' | 'USD';

export interface EnvVars {
    NODE_ENV: NodeEnv;
    PORT: number;
    API_PREFIX: string;
    DATABASE_URL: string;
    JWT_SECRET: string;
    JWT_EXPIRES_IN: string;
    BCRYPT_SALT_ROUNDS: number;
    SHOP_NAME: string;
    CURRENCY: Currency;
    MAX_DISCOUNT_PERCENT: number;
    OBSERV_APP_KEY?: string;
    OBSERV_APP_SECRET?: string;
}

export const envValidationSchema = Joi.object<EnvVars, true>({
    NODE_ENV: Joi.string()
        .valid('development', 'production', 'test')
        .default('development'),
    PORT: Joi.number().port().default(3000),
    API_PREFIX: Joi.string().trim().min(1).default('api'),
    DATABASE_URL: Joi.string()
        .uri({ scheme: ['postgres', 'postgresql'] })
        .required(),
    JWT_SECRET: Joi.string().min(32).required(),
    JWT_EXPIRES_IN: Joi.string()
        .pattern(/^\d+(ms|s|m|h|d|w|y)?$/i)
        .default('2h'),
    BCRYPT_SALT_ROUNDS: Joi.number().integer().min(4).max(15).default(10),
    SHOP_NAME: Joi.string().trim().min(1).default('Motos Shop'),
    CURRENCY: Joi.string().trim().uppercase().valid('BOB', 'USD').default('BOB'),
    MAX_DISCOUNT_PERCENT: Joi.number().min(0).max(50).default(15),
    OBSERV_APP_KEY: Joi.string().optional().allow(''),
    OBSERV_APP_SECRET: Joi.string().optional().allow(''),
});

export const envValidationOptions: Joi.ValidationOptions = {
    abortEarly: false,
    allowUnknown: true,
    convert: true,
};