import type Lenis from 'lenis'

let instance: Lenis | null = null

export function setLenisInstance(l: Lenis | null) {
  instance = l
}

export function getLenisInstance() {
  return instance
}
