import { loadEnvFile } from "node:process";

import {z} from "zod";

loadEnvFile(".env")
const envSchema = z.object({
    MONGODB_URL: z.string().min(1),
    PORT : z.coerce.number().default(4000),
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    JWT_ACCESS_SECRET: z.string().min(30),
    JWT_REFRESH_SECRET: z.string().min(30),
    JWT_ACCESS_EXPIRE: z.coerce.number().default(15)
})

export type Env = z.infer<typeof envSchema>;

export const env = envSchema.parse(process.env);