import { z } from 'zod';

const envSchema = z.object({
  PORT: z.coerce.number().int().positive(),
  BASE_URL: z.string().url(),
  DB_URL: z.string().min(1)
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  const formattedErrors = parsedEnv.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`).join('; ');
  throw new Error(`Invalid environment configuration: ${formattedErrors}`);
}

export const env = parsedEnv.data;
