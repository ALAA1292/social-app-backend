import envConfig from "./env.config.js";
export const redisConfig = envConfig.redis.url
    ? { url: envConfig.redis.url }
    : {};
