import * as T from 'three'
import { TAU, DEG, spectrum, clamp } from './math.js'
import { seaTexture } from './noise.js'

// Concentrate vertices at the eye and spread each successive ring out to sea.
function oceanGrid(segments, rings) {
  const positions = [], indices = []
  for (let j = 0; j <= rings; j++) {
    const r = .026 * (Math.exp(j / rings * 12.48) - 1)
    for (let i = 0; i < segments; i++) {
      const a = i * TAU / segments
      positions.push(r * Math.cos(a), 0, r * Math.sin(a))
      if (j === 0) continue
      const p = j * segments + i, q = j * segments + (i + 1) % segments
      indices.push(p, p - segments, q, q, p - segments, q - segments)
    }
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.setIndex(indices)
  return g
}

const waterVertex = `
uniform vec4 waves[${spectrum.length}];
varying vec3 world, slope;
varying float crest;
void main() {
  vec2 p = position.xz + cameraPosition.xz;
  float r = length(position.xz);
  float h = 0.;
  vec2 gradient = vec2(0.);
  crest = 0.;
  for(int i = 0; i < ${spectrum.length}; i++) {
    vec4 w = waves[i];
    float phase = dot(w.xy, p) + w.w;
    float s = sin(phase);
    float amp = w.z * (1. - smoothstep(62., 155., r * length(w.xy)));
    h += amp * (s + .14 * (s*s - .5));
    gradient += amp * cos(phase) * (1. + .28*s) * w.xy;
    crest += s * amp * length(w.xy);
  }
  world = vec3(p.x, h, p.y);
  slope = vec3(-gradient.x,1.,-gradient.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
}`

const waterFragment = `
uniform sampler2D detail, mirror, below, depthTex;
uniform mat4 mirrorMatrix;
uniform vec3 sun, sunlight, horizon, tint, zenith;
uniform float day, dusk, t, rough, clarity, fogDensity, motion, underwater;
uniform vec2 rippleOffset;
uniform vec2 wind, resolution, clipRange, boat, heading;
uniform float speed, wakePower;
uniform vec2 trail[14];
varying vec3 world, slope;
varying float crest;
float sat(float a) { return clamp(a,0.,1.); }
float depthAt(vec2 p) {
  float z = texture2D(depthTex,p).x;
  return clipRange.x * clipRange.y / max(.00001,clipRange.y - z*(clipRange.y-clipRange.x));
}
vec2 ripple(vec2 p) { return texture2D(detail, p).rg - .5; }

void main(){
  vec3 delta = world - cameraPosition;
  float dist = length(delta);
  vec3 v = -delta / dist;
  vec2 p = world.xz;
  vec2 uv = gl_FragCoord.xy/resolution;
  vec2 q = vec2(dot(wind,p), dot(vec2(-wind.y,wind.x),p)) + rippleOffset;
  vec2 a = ripple(q*.073-vec2(.043,.007)*motion);
  vec2 b = ripple(q*.166+vec2(-.112,.019)*motion+a*.033);
  vec2 c = ripple(q*.39-vec2(.153,.074)*motion+b*.037);
  vec2 micro = (a*.58 + b*.52 + c*.33);
  micro += ripple(q*.91-vec2(.29,.13)*motion+c*.054)*.248;
  micro = vec2(dot(micro,vec2(wind.x,-wind.y)),dot(micro,wind.yx));
  micro *= rough * (.3+.7*exp(-dist*.008));
  vec3 n = normalize(slope+vec3(micro.x,0.,micro.y));
  vec3 r = reflect(-v,n);
  float nv = sat(dot(n,v));
  float fresnel = .025 + .945 * pow(1.-nv,4.65);
  vec3 skyLine = pow(horizon,vec3(2.2));
  float mist = 1.-exp(-pow(fogDensity*dist,2.));
  float viewZ = 1./gl_FragCoord.w;
  float thickness = max(0.,depthAt(uv)-viewZ);
  vec2 dx = (mat3(viewMatrix)*vec3(n.x,0.,n.z)).xy;
  vec2 refractUv = clamp(uv+dx*.064*sat(thickness*.38),.001,.999);
  float bent = depthAt(refractUv) - viewZ;
  if(bent < 0.) refractUv = uv;
  else thickness = min(thickness*1.4+.15,bent);
  vec3 under = texture2D(below, refractUv).rgb;

  if(underwater>.5){
    float window = smoothstep(.642,.692,-dot(n,v));
    vec3 color = mix(tint*(.52+.38*n.y),under+vec3(.058,.116,.135),window);
    color = mix(color,tint*.63,mist);
    gl_FragColor = vec4(color,1.);
    #include <colorspace_fragment>
    return;
  }

  // Project onto the mean plane. Perturb the reflected image according to
  // the surface normal, with a wider vertical spread at grazing angles.
  vec4 projected = mirrorMatrix*vec4(p.x,0.,p.y,1.);
  vec2 mirrorUv = .5+.5*projected.xy/projected.w;
  vec2 stretch = vec2(-.092,.679);
  vec2 tilt = (mat3(viewMatrix)*vec3(n.x,0.,n.z)).xz;
  mirrorUv += tilt * stretch * min(1.,.025*dist+.44);
  vec3 reflected = texture2D(mirror,clamp(mirrorUv,.002,.998)).rgb;
  float edge = smoothstep(.4,.5,max(abs(mirrorUv.x-.5),abs(mirrorUv.y-.5)));
  reflected = mix(reflected,mix(skyLine,pow(zenith,vec3(2.2)),sat(r.y*1.64)),edge);

  vec4 noise = texture2D(detail,p*.049+motion*vec2(.013,.004));
  vec4 grain = texture2D(detail,p*.252 + .092*noise.rg + t*.013);
  float rippleFoam = texture2D(detail,p*.742+grain.rg*.14).b;
  float field = .51*noise.b+.34*grain.b+.15*rippleFoam;
  float reef = texture2D(detail,p*.0032 + noise.rg*.003).b;
  float radiance = .044+.956*day;
  float diffuse = sat(.42+.54*dot(n,sun));
  float depth = max(0., thickness*max(v.y,.08));
  vec3 body = tint*mix(.38,1.07,reef)*(.57+.52*diffuse);
  body += tint.g * vec3(.014,.27,.19)*sat(crest*1.4+world.y*.84);
  float shallows = (1.-smoothstep(3.,8.,depth)) * smoothstep(22.,41.,dist);
  body += vec3(.0,.245,.158)*exp(-depth*.18)*clarity*shallows;
  body *= radiance*mix(vec3(1.),vec3(.75,.55,.64),dusk);
  float trans = clarity * exp(-min(120.,thickness)*mix(1.15,.082,clarity));
  trans *= 1.-smoothstep(32.,59.,dist+thickness);
  vec3 transmitted = under*vec3(.65,.98,1.) + body*.21;
  body = mix(body,transmitted,trans);

  vec2 offset = p - boat;
  vec2 local = vec2(dot(offset,vec2(-heading.y,heading.x)),-dot(offset,heading));
  float side = abs(local.x);
  float shadow = (1.-smoothstep(1.4,3.9,side))*(1.-smoothstep(4.7,8.35,abs(local.y)));
  body *= 1.-.62*shadow;
  vec3 absorption = mix(vec3(.36,.525,.67), vec3(.73,.763,.775), dusk);
  reflected *= mix(absorption,vec3(.73,.84,.858),smoothstep(.23,.62,v.y));
  vec3 col = mix(body, reflected,fresnel);

  // A narrow bright solar image and a broader skirt of small wave glints.
  vec3 light = sun.y < -.02 ? -sun : sun;
  float spec = sat(dot(r,light));
  float glint = pow(spec, mix(26000.,1290.,sat(rough*1.75))) * 6.7;
  glint += .56*pow(spec, mix(9500.,239.,sat(rough*2.)));
  glint += .091*pow(spec, mix(4000.,42.,sat(rough*3.)));
  vec3 lamp = sunlight + (1.-day) * vec3(.135,.199,.34);
  col += glint*lamp*(.45+fresnel*1.26)*(1.-shadow*.9);
  col += body * sat(dot(-v,sun)) * sat(.4+crest)*.38;

  float foam = smoothstep(.35,.6,crest + (field-.51)*.45)*sat(rough*2.);
  float shoal = (1.-smoothstep(.05,.96,depth))*smoothstep(8.,11.,length(offset));
  foam += shoal * smoothstep(.33,.59,field+sin(depth*8.-t)*.093)*sat(rough*4.);
  float wake = 0.;
  if(dist < 135. && wakePower > .003 && length(offset)<54.) {
    // Distance to the path the stern actually travelled, including turns.
    float best = 1e4;
    float along = 0.;
    for (int i=0;i<13;i++) {
      vec2 ab = trail[i+1]-trail[i];
      vec2 ap = p-trail[i];
      float f = sat(dot(ab,ap)/max(.0001,dot(ab,ab)));
      vec2 d = ap-f*ab;
      float r2 = dot(d,d);
      if (r2<best) {
        best = r2;
        along = float(i)+f;
      }
    }
    float age = along / 13.;
    float width = 1.46 + age*7.;
    float track = sqrt(best) + (field-.5)*(1.35+age*4.);
    float outer = abs(track-width);
    float ruffle = exp(-outer*outer/(.29+age*1.6));
    float bubbles = (1.-smoothstep(.0,width+.36,track))*(1.-age);
    float lace = smoothstep(.24,.66,grain.b*.36+rippleFoam*.26+field*.38+grain.a*.12);
    wake = (ruffle*.85 + bubbles*.71) * (1.-smoothstep(.08,1.,age)) * (.12+lace)*wakePower;
    wake += (.52*lace+.08)*wakePower*(1.-smoothstep(0.,.96,age))*exp(-abs(track-width*1.39)*2.4);
    float hull = 2.14*(1.-smoothstep(-.5,7.,-local.y))+.06;
    float bow = 1.-smoothstep(-.45,.45,abs(side-hull+(field-.5)*1.06));
    wake += speed*bow*(1.-smoothstep(5.45,7.18,abs(local.y)))*(.38+lace)*1.28;
    col += vec3(.015,.18,.15)*sat(wake*2.)*radiance;
  }
  foam = sat((foam*.83 + wake)*(.62+grain.a*.43+.55*rippleFoam));
  vec3 froth = mix(vec3(.49,.72,.742),vec3(1.,1.,.982),sat(.16+foam*.66+(.5-grain.b)));
  col = mix(col,froth*radiance*(1.-.45*shadow),foam);
  col = mix(col, skyLine, mist);
  gl_FragColor = vec4(max(vec3(.0),col),1.);
  #include <colorspace_fragment>
}`

export function makeOcean(scene, sky, waves) {
  const reflected = new T.WebGLRenderTarget(1, 1)
  const transmitted = new T.WebGLRenderTarget(1, 1)
  transmitted.depthTexture = new T.DepthTexture(1, 1, T.UnsignedIntType)
  const mirrorCam = new T.PerspectiveCamera()
  const cut = new T.Plane(new T.Vector3(0, 1, 0), 5000)
  const u = { ...sky.u }
  const waveData = new Float32Array(waves.length * 4)
  for (const [name, value] of Object.entries({
    waves: waveData, detail: seaTexture(), mirror: reflected.texture, below: transmitted.texture,
    depthTex: transmitted.depthTexture, mirrorMatrix: new T.Matrix4(), tint: new T.Color(),
    rough: 0, clarity: 0, fogDensity: 0, motion: 0, underwater: 0, wind: new T.Vector2(), rippleOffset: new T.Vector2(),
    resolution: new T.Vector2(), clipRange: new T.Vector2(), boat: new T.Vector2(),
    heading: new T.Vector2(), speed: 0, wakePower: .97, trail: Array.from({ length: 14 }, () => new T.Vector2()),
  })) u[name] = { value }
  const water = new T.Mesh(oceanGrid(512, 286), new T.ShaderMaterial({
    uniforms: u, vertexShader: waterVertex, fragmentShader: waterFragment, side: T.DoubleSide,
  }))
  water.frustumCulled = false
  scene.add(water)
  const gaze = new T.Vector3()
  let stern
  const fogColor = new T.Color()
  function render(renderer, camera, env, sim, submarine, quality, target, dt) {
    const size = renderer.getDrawingBufferSize(u.resolution.value)
    reflected.setSize(Math.round(size.x * (.36 + .32 * quality)), Math.round(size.y * (.36 + .32 * quality)))
    transmitted.setSize(Math.round(size.x * .6), Math.round(size.y * .6))
    for (let i = 0; i < waves.length; i++) waveData.set(waves[i], i * 4)
    u.rough.value = clamp(env.height * 2.6) * env.chop * (.65 + env.wind * .021)
    u.motion.value += dt*(.54+.028*env.wind)
    const wind=u.wind.value
    const wx=Math.sin(env.direction*DEG), wz=-Math.cos(env.direction*DEG)
    if (wind.lengthSq()>0) {
      const {x,z}=camera.position
      const dx=wind.x-wx,dz=wind.y-wz
      u.rippleOffset.value.x+=dx*x+dz*z
      u.rippleOffset.value.y+=dx*z-dz*x
    }
    wind.set(wx,wz)
    u.clarity.value = env.transparency
    u.underwater.value = Number(submarine)
    u.fogDensity.value = scene.fog.density
    u.clipRange.value.set(camera.near, camera.far)
    u.tint.value.set(env.color)
    if (submarine) u.tint.value.multiplyScalar(.18 + sky.u.day.value * .69)
    u.heading.value.set(Math.sin(sim.heading), -Math.cos(sim.heading))
    u.boat.value.set(sim.x, sim.z)
    u.speed.value = clamp(sim.speed / 7)
    u.wakePower.value = T.MathUtils.damp(u.wakePower.value, u.speed.value, .952, dt)
    const trail = u.trail.value
    trail[0].copy(u.boat.value).addScaledVector(u.heading.value, -5.2)
    if (!stern) {
      stern = trail[0].clone()
      for (let i = 1; i < trail.length; i++) trail[i].copy(stern).addScaledVector(u.heading.value, -3*i)
    }
    if (trail[0].distanceTo(stern) >= 3.) {
      for (let i = trail.length - 1; i > 1; i--) trail[i].copy(trail[i-1])
      trail[1].copy(stern)
      stern.copy(trail[0])
    }

    camera.updateMatrixWorld()
    water.visible = false
    renderer.clippingPlanes = [cut]
    renderer.shadowMap.needsUpdate = true
    if (!submarine) {
      camera.getWorldDirection(gaze)
      gaze.y *= -1
      mirrorCam.position.copy(camera.position)
      mirrorCam.position.y *= -1
      mirrorCam.up.set(0, -1, 0)
      mirrorCam.lookAt(gaze.add(mirrorCam.position))
      mirrorCam.projectionMatrix.copy(camera.projectionMatrix)
      mirrorCam.projectionMatrixInverse.copy(camera.projectionMatrixInverse)
      mirrorCam.updateMatrixWorld()
      u.mirrorMatrix.value.multiplyMatrices(mirrorCam.projectionMatrix, mirrorCam.matrixWorldInverse)
      cut.normal.y = 1
      cut.constant = .14
      renderer.setRenderTarget(reflected)
      renderer.render(scene, mirrorCam)
    }
    cut.normal.y = submarine ? 1 : -1
    cut.constant = .85 * env.height
    sky.mesh.visible = submarine
    fogColor.copy(scene.fog.color)
    const originalDensity = scene.fog.density
    if (!submarine) {
      scene.fog.color.copy(u.tint.value).multiplyScalar(.55)
      scene.fog.density = .003
      camera.layers.set(2)
    } else {
      scene.fog.density = .001
    }
    renderer.setRenderTarget(transmitted)
    renderer.render(scene, camera)
    camera.layers.set(0)
    scene.fog.color.copy(fogColor)
    scene.fog.density = originalDensity
    sky.mesh.visible = !submarine
    cut.constant = 5000
    water.visible = true
    renderer.setRenderTarget(target)
    renderer.setClearColor(scene.fog.color)
    if (submarine) camera.layers.enable(2)
    renderer.render(scene, camera)
    camera.layers.set(0)
  }
  return { render, detail: u.detail.value }
}
