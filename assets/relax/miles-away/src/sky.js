import * as T from 'three'
import { TAU, smooth, clamp, mix } from './math.js'
import { cloudVolume } from './noise.js'

const skyVertex = `
varying vec3 ray;
void main() {
  ray = position;
  gl_Position = (projectionMatrix * vec4(mat3(viewMatrix) * position, 1.)).xyww;
}`

// Colours inside this shader are chosen in display space. Convert to linear
// before writing so the same pass can be used in the mirror and on screen.
const skyFragment = `
precision highp sampler3D;
uniform sampler3D volume;
uniform vec3 sun, horizon, zenith, sunlight;
uniform float day, dusk, coverage, haze, fog, t, quality;
uniform vec2 drift;
varying vec3 ray;

float hash(vec3 p) {
  p = fract(p * vec3(.1031,.1030,.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.x+p.y)*p.z);
}

float density(vec3 p) {
  float h = p.y;
  float profile = smoothstep(.0,.135,h) * (1.-smoothstep(.32,1.,h));
  vec3 q = p*vec3(.161,.237,.161) + vec3(drift.x+.531,.417,drift.y+.293);
  q.x += h*.025;
  float shape = texture(volume,q).r;
  float d = shape + .456*profile - 1.279 + coverage*.695;
  if(d < -.12) return 0.;
  float detail = texture(volume, q*3.8+vec3(.124,t*.00048,0.)).r;
  d += (detail-.5)*.42;
  d += (texture(volume,q*12.9 + drift.yxy).r-.5)*.135;
  return clamp(5.6*d,0.,1.)*profile;
}

vec3 clouds(vec3 dir, vec3 bg, float s) {
  if (dir.y < .002 || coverage < .002) return bg;
  float height = sqrt(dir.y*dir.y+.001);
  float begin = .9/height;
  float len = min(1./height, 8.);
  float shade = smoothstep(.002,.105,dir.y) * smoothstep(.0,.12,coverage);
  float count = mix(20.,78.,quality);
  float stepSize = len/count;
  float dist = begin + stepSize * (.17+.66*hash(vec3(gl_FragCoord.xy, .28)));
  float alpha = 1.;
  vec3 col = vec3(0.);
  vec3 light = sun.y >= -.08 ? sun : -sun;
  light.y = max(.21,light.y);
  vec3 lit = mix(vec3(.34,.43,.60),mix(vec3(1.12,1.10,1.045),vec3(1.25,.715,.392),dusk),day);
  vec3 shadow = mix(vec3(.049,.076,.147),mix(vec3(.47,.605,.74),vec3(.47,.345,.43),dusk),day);
  for(int i=0;i<78;i++) {
    if(float(i)>=count || alpha<.016) break;
    vec3 p = vec3(dir.x,height,dir.z)*dist;
    p.y -= .9;
    float d = density(p);
    if(d > .002) {
      float obscured = density(p+light*.095)*.69 + density(p+light*.285)*.56
                       + density(p+light*.59)*.31;
      float energy = exp(-obscured*2.3);
      float rim = pow(max(0.,s),18.)*day;
      vec3 c = mix(shadow,lit,clamp(.28*p.y + .86*energy,0.,1.));
      c += (.059 + rim*.21)*energy*sunlight;
      c += day*.08*smoothstep(.05,.56,p.y);
      float opacity = 1.-exp(-d*stepSize*8.);
      col += c*alpha*opacity;
      alpha *= 1.-opacity;
    }
    dist += stepSize;
  }
  return mix(bg,bg*alpha+col,shade * exp(-(.008+.026*haze)*begin));
}

void main(){
  vec3 d = normalize(ray);
  float y = max(0.,d.y);
  float s = dot(d,sun);
  float f = pow(1.-exp(-y*4.57), .65);
  vec3 col = mix(horizon,zenith,f);
  float towardSun = max(0.,s);
  float on = smoothstep(-.135,.015,sun.y);
  col += mix(vec3(.276,.196,.103),vec3(.68,.265,.068),dusk)
    *pow(towardSun,6.)*on;
  col += vec3(.1,.14,.14)*day*(1.-dusk)*pow(towardSun,32.);
  vec3 glow = mix(vec3(1.,.85,.54),vec3(.67,.165,.022),dusk);
  col += glow*(.5*pow(towardSun,166.)+.65*pow(towardSun,1700.))*on;
  float disc = mix(.000049,.00032,dusk);
  col += vec3(1.,.99,.86)*smoothstep(1.-disc,1.-disc*.72,s)*on*2.;
  if(day<.99 && y>.0) {
    vec3 grid = d*394.;
    float star = hash(floor(grid));
    float radius = length(fract(grid)-.5);
    col += (1.-day)*smoothstep(.015,.29,y)*smoothstep(.94,1.,star)
           *(1.-smoothstep(.0,.34,radius))*(.75+.25*sin(125.*star+t*.7));
    float moon = max(0.,-s);
    col += vec3(.49,.615,1.)*(.19*pow(moon,100.)+.39*pow(moon,1200.));
    col += vec3(.85,.93,1.)*smoothstep(.999901,.999931,moon);
  }
  if(y>.004) {
    vec3 wisps = vec3(d.x,1.,d.z) / (.08+y);
    float veil = texture(volume,wisps*vec3(.15,.022,.051)+vec3(.4+drift.x,0.,0.)).r;
    col += smoothstep(.54,.91,veil)*.21*coverage*day;
  }
  col = clouds(d,col,s);
  col = mix(col,horizon,clamp(fog*.85+haze*.26*(1.-y),0.,1.));
  col = mix(col,horizon,1.-smoothstep(-.045,.015,d.y));
  col += (hash(vec3(gl_FragCoord.xy, .574))-.5)/255.;
  gl_FragColor = vec4(pow(max(vec3(0.),col),vec3(2.2)),1.);
  #include <colorspace_fragment>
}`

export function makeSky(scene) {
  const u = {}
  for (const key of ['day', 'dusk', 'coverage', 't', 'fog', 'haze', 'quality']) u[key] = { value: 0 }
  for (const key of ['horizon', 'sun', 'zenith', 'sunlight']) u[key] = { value: new T.Vector3() }
  u.volume = { value: cloudVolume() }
  u.drift = { value: new T.Vector2() }
  const sky = new T.Mesh(new T.BoxGeometry(), new T.ShaderMaterial({
    uniforms: u, vertexShader: skyVertex, fragmentShader: skyFragment, side: T.BackSide,
    depthWrite: false, depthFunc: T.LessEqualDepth,
  }))
  sky.renderOrder = 10
  sky.frustumCulled = false
  scene.add(sky)
  const key = new T.DirectionalLight()
  const ambient = new T.HemisphereLight()
  const bounce = new T.DirectionalLight(0xfff1d8, .58)
  bounce.position.set(3, 2, 5)
  key.castShadow = true
  Object.assign(key.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 3, far: 84 })
  key.shadow.mapSize.set(2048, 2048)
  key.shadow.bias = -.00018
  key.shadow.normalBias = .018
  scene.fog = new T.FogExp2(0xb8d6e9, .001)
  for(const light of [key,ambient,bounce]) light.layers.enable(2)
  scene.add(key, key.target, ambient, bounce)

  function update(env, t, dt, boat, underwater, quality) {
    const angle = TAU * (env.time - 12) / 24
    const h = .86 * Math.cos(angle), az = -angle + .084*Math.sin(angle)
    const sun = u.sun.value.set(Math.sin(az) * Math.cos(h), Math.sin(h), -Math.cos(az) * Math.cos(h))
    const day = smooth(-.23, .135, h)
    const dusk = (1 - smooth(.015, .29, h)) * smooth(-.24, -.025, h)
    const cover = smooth(.53, 1, env.clouds)
    const horizon = u.horizon.value.set(.08 + .68 * day, .136 + .72 * day, .237 + .65 * day)
    const zenith = u.zenith.value.set(.012 + .003 * day, .034 + .311 * day, .092 + .587 * day)
    horizon.lerp(new T.Vector3(1., .618, .389), dusk * .88)
    zenith.lerp(new T.Vector3(.14, .205, .427), dusk * .81)
    horizon.lerp(new T.Vector3(.63, .676, .691), clamp(cover * .61 + env.fog * .6) * day)
    zenith.lerp(horizon, .08 * env.haze + cover * .52)
    const light = u.sunlight.value.set(1, 1 - dusk * .414, .92 - dusk * .59)
    light.multiplyScalar(day * (1 - cover * .75))
    u.day.value = day
    u.dusk.value = dusk
    u.haze.value = env.haze
    u.fog.value = env.fog
    u.t.value = t
    u.quality.value = quality
    u.coverage.value = env.clouds
    const wind = env.direction * Math.PI / 180
    u.drift.value.x += Math.sin(wind) * dt * env.wind * .000051
    u.drift.value.y -= Math.cos(wind) * dt * env.wind * .000051

    key.target.position.copy(boat).y = 5
    key.position.copy(key.target.position).addScaledVector(sun, h < 0 ? -41 : 41)
    key.color.setRGB(1, .927 - .54 * dusk, .791 - .6 * dusk)
    if (h < 0) key.color.setRGB(.42, .64, 1.)
    key.intensity = (h < 0 ? .55 * smooth(0, -.22, h) : 3.05 * smooth(0, .24, h)) * (1 - .88 * cover) * (1 - env.fog * .8)
    ambient.color.setRGB(.69 - .11 * dusk, .825 - .31 * dusk, 1.0)
    ambient.groundColor.setRGB(.325, .44, .485)
    ambient.intensity = mix(.118, 1.91 + cover * .34, day)
    bounce.intensity = .73 * day
    const fog = scene.fog
    fog.color.setRGB(horizon.x ** 2.2, horizon.y ** 2.2, horizon.z ** 2.2)
    fog.density = 1.46 / env.visibility + env.haze * .0024 + env.fog ** 2 * .029
    if (underwater) {
      fog.color.set(env.color).multiplyScalar((.18 + day * .69) * .63)
      fog.density = .038 + .071 * (1 - env.transparency)
    }
    sky.visible = !underwater
  }
  return { u, update, mesh: sky }
}
