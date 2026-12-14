import * as T from 'three'
import { clamp, mix, randomStream, TAU } from './math.js'

// Periodic value noise. Each octave wraps exactly once at the texture boundary.
function lattice(rows, side, random) {
  const data = Float32Array.from({ length: side ** rows }, random)
  const m = side - 1
  return (x, y, z = 0) => {
    const i = x | 0, j = y | 0, k = z | 0
    let a = x - i, b = y - j, c = z - k
    a *= a * (3 - 2 * a)
    b *= b * (3 - 2 * b)
    c *= c * (3 - 2 * c)
    function plane(l) {
      const s = (l & m) * side * side
      const p = s + (j & m) * side, q = s + ((j + 1) & m) * side
      return mix(mix(data[p + (i & m)], data[p + ((i + 1) & m)], a),
        mix(data[q + (i & m)], data[q + ((i + 1) & m)], a), b)
    }
    return rows === 2 ? plane(0) : mix(plane(k), plane(k + 1), c)
  }
}

export function cloudVolume() {
  const n = 64, random = randomStream(913)
  const values = new Float32Array(n ** 3)
  for (let i = 0; i < 4; i++) {
    const side = 4 << i, field = lattice(3, side, random), f = side / n
    let p = 0
    for (let z = 0; z < n; z++) for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      values[p++] += (field(x * f, y * f, z * f) - .5) * .53 * Math.pow(.54, i)
    }
  }
  const tex = new T.Data3DTexture(Uint8Array.from(values, v => 255 * clamp(.5 + 1.52 * v)), n, n, n)
  tex.format = T.RedFormat
  tex.minFilter = tex.magFilter = T.LinearFilter
  tex.wrapR = tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.needsUpdate = true
  return tex
}

// Two derivative channels for capillary waves, a foam field and fine bubbles.
export function seaTexture() {
  const side = 512, m = side - 1, random = randomStream(4723)
  const pixels = new Uint8Array(side * side * 4)
  const h = new Float32Array(side ** 2), f = new Float32Array(side ** 2)
  for (let j = 0; j < 7; j++) {
    const n = 4 << j, scale = n / side, field = lattice(2, n, random)
    const amp = Math.pow(.66, j)
    for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
      const k = y * side + x
      const v = field(x * scale, y * scale) - .5
      f[k] += v * amp
      h[k] += v * Math.pow(.4, j)
    }
  }
  // Superpose waves with varying frequencies and directions, quantized to tile.
  for (let j = 0; j < 78; j++) {
    const k = Math.exp(mix(2, 4.73, random()))
    const a = (random() + random() - 1) * 1.68
    const dx = Math.round(Math.cos(a) * k) * TAU / side
    const dy = Math.round(Math.sin(a) * k) * TAU / side
    const amp = .8 / k, start = random() * TAU
    for (let y = 0; y < side; y++) {
      const p = dy * y + start
      for (let x = 0; x < side; x++) h[y * side + x] += Math.sin(x * dx + p) * amp
    }
  }
  for (let y = 0; y < side; y++) for (let x = 0; x < side; x++) {
    const k = y * side + x
    const dx = h[y * side + ((x + 1) & m)] - h[y * side + ((x - 1) & m)]
    const dy = h[((y + 1) & m) * side + x] - h[((y - 1) & m) * side + x]
    pixels[k * 4] = 255 * clamp(.5 + dx * 1.31)
    pixels[k * 4 + 1] = 255 * clamp(.5 + dy * 1.31)
    pixels[k * 4 + 2] = 255 * clamp(.5 + f[k] * .59)
    pixels[k * 4 + 3] = 255 * random()
  }
  const tex = new T.DataTexture(pixels, side, side)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.generateMipmaps = true
  tex.minFilter = T.LinearMipmapLinearFilter
  tex.magFilter = T.LinearFilter
  tex.anisotropy = 4
  tex.needsUpdate = true
  return tex
}
