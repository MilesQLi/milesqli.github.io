export const TAU = Math.PI * 2, DEG = Math.PI / 180
export const clamp = (x, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, x))
export const mix = (a, b, t) => a + (b - a) * t
export const mod = (x, n) => ((x % n) + n) % n
export const difference = (to, from, n = TAU) => mod(to - from + n / 2, n) - n / 2
export const approach = (x, goal, dt, rate) => mix(x, goal, 1 - Math.exp(-rate * dt))
export function smooth(lo, hi, x) {
  const f = clamp((x - lo) / (hi - lo))
  return f * f * (3 - 2 * f)
}
export function randomStream(seed) {
  let a = seed | 0
  return () => {
    a = (a + 0x6D2B79F5) | 0
    let x = Math.imul(a ^ (a >>> 15), 1 | a)
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x)
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296
  }
}

// Wave lengths in metres, relative amplitudes, angles off the wind and phases.
export const spectrum = [
  [32, .225, .13, .2], [18, .151, -.47, 2.9], [10.8, .104, .54, 1.8],
  [7.1, .063, -.25, 4.2], [4.7, .045, .8, .8], [3.5, .038, -1.1, 5.7],
  [2.3, .023, -.14, 2.2], [1.52, .016, .42, .4], [1.17, .012, -.69, 5.2],
]
export function waveTable() {
  return spectrum.map(() => new Float32Array(4))
}
// Rotate the wave spectrum around the viewer, preserving its phase there even
// many kilometres out. Switching wind direction should never sweep waves by.
export function setWaves(waves, env, clock, eye = { x:0, z:0 }) {
  for (let i = 0; i < waves.length; i++) {
    const [length, amp, offset, phase] = spectrum[i]
    const k = TAU / length
    const angle = env.direction * DEG + Math.PI + offset
    const w = waves[i]
    const dx=Math.fround(k * Math.sin(angle)), dz=Math.fround(-k * Math.cos(angle))
    if (w.originPhase===undefined) w.originPhase=phase
    else w.originPhase=mod(w.originPhase+(w[0]-dx)*eye.x+(w[1]-dz)*eye.z,TAU)
    w[0] = dx
    w[1] = dz
    w[2] = amp * env.height * mix(1, env.chop, clamp((i - 1) * .38))
    w[3] = w.originPhase - mod(Math.sqrt(9.81 * k) * clock, TAU)
  }
}
export function surface(waves, x, z) {
  let h = 0
  for (let i = 0; i < waves.length; i++) {
    const w = waves[i]
    const s = Math.sin(x * w[0] + z * w[1] + w[3])
    h += w[2] * (s + .14 * (s * s - .5))
  }
  return h
}
