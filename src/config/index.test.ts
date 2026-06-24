import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

describe('config defaults', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.unstubAllEnvs()
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('uses the README documented defaults when env vars are missing', async () => {
    const { config } = await import('./index')

    expect(config.apiUrl).toBe('/api')
    expect(config.wsUrl).toBe('ws://localhost:3000')
  })

  it('uses provided env vars when set', async () => {
    vi.stubEnv('VITE_API_URL', 'https://api.example.com')
    vi.stubEnv('VITE_WS_URL', 'wss://ws.example.com')
    vi.stubEnv('VITE_ANALYTICS_URL', 'https://analytics.example.com')

    const { config } = await import('./index')

    expect(config.apiUrl).toBe('https://api.example.com')
    expect(config.wsUrl).toBe('wss://ws.example.com')
    expect(config.analyticsEndpoint).toBe('https://analytics.example.com')
  })
})

describe('validateEnv', () => {
  it('returns defaults for missing values', async () => {
    const { validateEnv } = await import('./schema')
    const result = validateEnv({})
    expect(result.VITE_API_URL).toBe('/api')
    expect(result.VITE_WS_URL).toBe('ws://localhost:3000')
    expect(result.VITE_ANALYTICS_URL).toBe('')
  })

  it('returns defaults for empty string values', async () => {
    const { validateEnv } = await import('./schema')
    const result = validateEnv({
      VITE_API_URL: '',
      VITE_WS_URL: '',
    })
    expect(result.VITE_API_URL).toBe('/api')
    expect(result.VITE_WS_URL).toBe('ws://localhost:3000')
  })
})
