import { z } from 'zod'

function emptyStringToUndefined(val: unknown) {
  return val === '' ? undefined : val
}

const envSchema = z.object({
  VITE_API_URL: z
    .preprocess(emptyStringToUndefined, z.string().default('/api')),
  VITE_WS_URL: z
    .preprocess(emptyStringToUndefined, z.string().default('ws://localhost:3000')),
  VITE_ANALYTICS_URL: z
    .preprocess(emptyStringToUndefined, z.string().default('')),
})

export type Env = z.infer<typeof envSchema>

export function validateEnv(
  env: Record<string, string | undefined>,
): Env {
  const result = envSchema.safeParse(env)
  if (!result.success) {
    console.warn('[config] Invalid or missing environment variables:')
    for (const issue of result.error.issues) {
      console.warn(
        `  - ${issue.path.join('.')}: ${issue.message}`,
      )
    }
    return envSchema.parse(env)
  }
  return result.data
}
