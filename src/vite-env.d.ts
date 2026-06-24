/// <reference types="vite/client" />

import type { Env } from './config/schema'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface ImportMetaEnv extends Env {}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
