/**
 * Audio for the cinematic intro.
 *
 * Browsers block sound-on autoplay until the page has seen a user gesture,
 * so nothing here assumes playback will succeed: the caller gets a promise
 * it can branch on, and an explicit "blocked" path that waits for the first
 * click/keypress instead. The user's mute choice is remembered across visits.
 */

const SOUND_SRC = '/sounds/intro-tadum.mp3'
const SOUND_PREF_KEY = 'hk_intro_sound'

/** Loud enough to land, quiet enough not to startle someone on headphones. */
export const PEAK_VOLUME = 0.55

export function soundEnabled(): boolean {
  if (typeof window === 'undefined') return false
  return window.localStorage.getItem(SOUND_PREF_KEY) !== 'off'
}

export function rememberSoundPref(on: boolean) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(SOUND_PREF_KEY, on ? 'on' : 'off')
}

export function createIntroAudio(): HTMLAudioElement {
  const audio = new Audio(SOUND_SRC)
  audio.preload = 'auto'
  // Starts silent and is ramped up — a hard start at full volume clicks.
  audio.volume = 0
  return audio
}

/**
 * Linear volume ramp. Returns a cancel function so an unmount mid-fade
 * can't leave an interval running against a discarded element.
 */
export function rampVolume(audio: HTMLAudioElement, to: number, ms: number): () => void {
  const from = audio.volume
  const start = performance.now()
  let frame = 0

  const step = (now: number) => {
    const t = Math.min(1, (now - start) / ms)
    audio.volume = Math.max(0, Math.min(1, from + (to - from) * t))
    if (t < 1) frame = requestAnimationFrame(step)
  }
  frame = requestAnimationFrame(step)

  return () => cancelAnimationFrame(frame)
}

export function stopIntroAudio(audio: HTMLAudioElement | null) {
  if (!audio) return
  audio.pause()
  audio.currentTime = 0
  // Releases the decoded buffer instead of leaving it parked in memory.
  audio.removeAttribute('src')
  audio.load()
}
