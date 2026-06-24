import { validateEnv } from './schema'

const env = validateEnv(import.meta.env as Record<string, string | undefined>)

export const config = {
  apiUrl: env.VITE_API_URL,
  wsUrl: env.VITE_WS_URL,
  analyticsEndpoint: env.VITE_ANALYTICS_URL,
  refreshInterval: 10_000,
  wsReconnectDelay: 3_000,
  wsBroadcastInterval: 5_000,
} as const
