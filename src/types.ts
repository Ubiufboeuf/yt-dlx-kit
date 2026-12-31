import type { Resolution } from '@/index'

export interface FragmentFromURLOptions {
  qualities: Resolution[]
  output: string
}

export interface Stream {
  path: string
  res: string
}