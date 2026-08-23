import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../lib/useReducedMotion'

interface Particle {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  hue: 'ice' | 'violet' | 'ink'
  o: number
  oDir: number
}

const COLORS: Record<Particle['hue'], string> = {
  ice: '47, 143, 196',
  violet: '139, 123, 255',
  /* neutral dust — a light value, since these sit on the dark page */
  ink: '198, 197, 208',
}

/**
 * Ambient atmospheric dust for the hero — a quiet canvas particle field,
 * not a "look at me" effect. Density scales down on small screens and the
 * field freezes on a single still frame for reduced-motion visitors.
 */
export function ParticleField({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles: Particle[] = []
    let frame = 0
    let running = true

    function resize() {
      const canvasEl = canvasRef.current
      if (!canvasEl) return
      width = canvasEl.clientWidth
      height = canvasEl.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvasEl.width = width * dpr
      canvasEl.height = height * dpr
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0)

      const density = width < 640 ? 18000 : 9000
      const count = Math.min(80, Math.floor((width * height) / density))
      particles = Array.from({ length: count }, () => spawn())
    }

    function spawn(): Particle {
      const hues: Particle['hue'][] = ['ink', 'ink', 'ice', 'violet']
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.4 + 0.4,
        vx: (Math.random() - 0.5) * 0.06,
        vy: -Math.random() * 0.12 - 0.02,
        hue: hues[Math.floor(Math.random() * hues.length)],
        o: Math.random() * 0.28 + 0.06,
        oDir: Math.random() > 0.5 ? 1 : -1,
      }
    }

    function draw() {
      if (!running) return
      ctx!.clearRect(0, 0, width, height)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        p.o += p.oDir * 0.0015
        if (p.o > 0.55 || p.o < 0.08) p.oDir *= -1
        if (p.y < -10) {
          p.y = height + 10
          p.x = Math.random() * width
        }
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10

        ctx!.beginPath()
        ctx!.fillStyle = `rgba(${COLORS[p.hue]}, ${p.o})`
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx!.fill()
      }
      frame = requestAnimationFrame(draw)
    }

    function drawStill() {
      ctx!.clearRect(0, 0, width, height)
      for (const p of particles) {
        ctx!.beginPath()
        ctx!.fillStyle = `rgba(${COLORS[p.hue]}, ${p.o})`
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx!.fill()
      }
    }

    resize()
    window.addEventListener('resize', resize)

    const onVisibility = () => {
      running = !document.hidden && !reducedMotion
      if (running) frame = requestAnimationFrame(draw)
    }
    document.addEventListener('visibilitychange', onVisibility)

    if (reducedMotion) {
      drawStill()
    } else {
      frame = requestAnimationFrame(draw)
    }

    return () => {
      running = false
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
