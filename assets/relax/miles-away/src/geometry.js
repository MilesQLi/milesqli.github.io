import * as T from 'three'

export const vec = (v) => v.isVector3 ? v : new T.Vector3(...v)
export function mesh(group, geo, mat, position) {
  const m = new T.Mesh(geo, mat)
  if (position) m.position.copy(vec(position))
  m.castShadow = m.receiveShadow = true
  group.add(m)
  return m
}
export function box(group, mat, pos, dims) {
  return mesh(group, new T.BoxGeometry(...dims), mat, pos)
}
export function rod(group, mat, start, end, radius, tip = radius, segments = 10) {
  const a = vec(start), b = vec(end), direction = b.clone().sub(a)
  const m = mesh(group, new T.CylinderGeometry(tip, radius, direction.length(), segments), mat, a.clone().lerp(b, .5))
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0), direction.normalize())
  return m
}
export function tube(group, mat, points, radius, steps = 28) {
  const path = new T.CatmullRomCurve3(points.map(vec))
  return mesh(group, new T.TubeGeometry(path, steps, radius, 7), mat)
}
export function ellipsoid(group, mat, pos, radii, detail = 20) {
  return mesh(group, new T.SphereGeometry(1, detail, Math.ceil(detail * .68)).scale(...radii), mat, pos)
}
export function surfaceGrid(cols, rows, at) {
  const points = [], uv = [], index = []
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
    const a = i / cols, b = j / rows
    const p = at(a, b, i, j)
    points.push(p[0], p[1], p[2])
    uv.push(p[3] ?? a, p[4] ?? b)
    const k = (cols + 1) * j + i, above = k - cols - 1
    if (i > 0 && j > 0) index.push(above-1, above, k, above-1, k, k-1)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  geo.setIndex(index)
  geo.computeVertexNormals()
  return geo
}

// Group static parts by material so the many small fittings cost few draw calls.
export function batch(group) {
  const bins = new Map()
  group.updateWorldMatrix(true, true)
  const inverse = group.matrixWorld.clone().invert()
  group.traverse(obj => {
    if (!obj.isMesh) return
    if (!bins.has(obj.material)) bins.set(obj.material, [])
    bins.get(obj.material).push(obj)
  })
  for (const [mat, parts] of bins) {
    const positions = [], normals = [], uvs = [], indices = [], colors = []
    for (const m of parts) {
      const geo = m.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse, m.matrixWorld))
      const { position, normal, uv, color } = geo.attributes
      const offset = positions.length / 3
      for (let i = 0; i < position.count; i++) {
        positions.push(position.getX(i), position.getY(i), position.getZ(i))
        normals.push(normal.getX(i), normal.getY(i), normal.getZ(i))
        uvs.push(uv?.getX(i) ?? 0, uv?.getY(i) ?? 0)
        if (mat.vertexColors) colors.push(color.getX(i), color.getY(i), color.getZ(i))
      }
      const count = geo.index?.count ?? position.count
      for (let i = 0; i < count; i++) indices.push(offset + (geo.index ? geo.index.getX(i) : i))
      m.removeFromParent()
      geo.dispose()
      m.geometry.dispose()
    }
    const geo = new T.BufferGeometry()
    geo.setIndex(indices)
    geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
    geo.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
    geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2))
    if (colors.length) geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
    mesh(group, geo, mat)
  }
}
export function canvasTexture(w, h, draw) {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  draw(canvas.getContext('2d'), w, h)
  const tex = new T.CanvasTexture(canvas)
  tex.colorSpace = T.SRGBColorSpace
  tex.anisotropy = 8
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  return tex
}
