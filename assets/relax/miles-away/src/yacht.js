import * as T from 'three'
import { DEG, TAU, mix, clamp, smooth, randomStream, approach, surface } from './math.js'
import { box, ellipsoid, rod, tube, mesh, surfaceGrid, batch, canvasTexture } from './geometry.js'

export function beam(z) {
  const u = clamp((z + 7.14) / 13.35)
  return .045 + 2.26 * Math.sin(u * 2.39) ** .84
}
export const deckHeight = z => 1.364 + .31 * (z / 7.14) ** 2
const mastZ = -1.32
const sides = [-1, 1]

function plankMap() {
  const rand = randomStream(304)
  return canvasTexture(1024, 2048, (ctx,w,h) => {
    ctx.fillStyle = '#583d2a'
    ctx.fillRect(0,0,w,h)
    for (let i = 0; i < 32; i++) {
      const x = i*32, cut = Math.floor(rand()*h)
      ctx.fillStyle = `hsl(${30+rand()*4} 48% ${54+rand()*12}%)`
      ctx.fillRect(x+1.3,0,29.4,h)
      for(let j=0;j<420;j++){
        ctx.fillStyle = rand()>.4 ? '#44180512' : '#fbeec818'
        ctx.fillRect(x+1+rand()*29,rand()*h,.4+rand()*1.28,6+rand()*217)
      }
      ctx.fillStyle='#382718'
      ctx.fillRect(x,cut,32,2)
    }
  })
}

function clothMap(jib) {
  const random = randomStream(324)
  return canvasTexture(1024,2048,(c,w,h) => {
    const fill=c.createLinearGradient(0,0,w,0)
    for(const [x,color] of [[0,'#c3b99f'],[.042,'#ded6bf'],[.184,'#f8efda'],[.46,'#fffef2'],[.81,'#fff8e8'],[.97,'#e7e2d0'],[1,'#f6e4c4']]) fill.addColorStop(x,color)
    c.fillStyle=fill
    c.fillRect(0,0,w,h)
    for(let i=0;i<46;i++){
      const x=random()*w, y=random()*h
      const alpha=random()*.105
      c.beginPath()
      c.moveTo(x, y)
      c.quadraticCurveTo(x*.45,y+72*random()-36,0,y+54*random()-27)
      c.lineTo(0,y)
      c.fillStyle='rgba(154,127,84,'+alpha+')'
      c.fill()
    }
    for(let i=0;i<18500;i++) {
      c.fillStyle = i%2 ? '#856f4f08' : '#ffffff66'
      c.fillRect(random()*w, random()*h, random()*48, .9)
    }
    for (let j=1;j<15;j++) {
      c.beginPath()
      c.moveTo(0,j*h/15)
      c.quadraticCurveTo(w*.51,j*h/15+10,w,j*h/15-31)
      c.lineWidth=5
      c.strokeStyle='#76634931'
      c.stroke()
      c.lineWidth=1.3
      c.strokeStyle='#826d5380'
      c.stroke()
    }
    for (const side of [0,1]){
      c.fillStyle='#c6bfa988'
      c.fillRect(side ? w-12 : 0,0,12,h)
      c.beginPath()
      c.moveTo(w*side,h)
      c.lineTo(w*side,h-189)
      c.lineTo(w*(side ? .82 : .18),h)
      c.fillStyle='#c3ba9e66'
      c.fill()
      for(let i=1;i<7;i++) {
        c.strokeStyle='#685e493e'
        c.beginPath()
        c.moveTo(w*side,h)
        c.lineTo(side ? w-190+28*i : 190-28*i,h-30*i)
        c.stroke()
      }
    }
    if(!jib) for(let j=1;j<5;j++) {
      c.fillStyle='#84786052'
      c.fillRect(w*.56,j*h*.199,453,7)
    }
    c.fillStyle='#837c6766'
    c.fillRect(0,h-18,w,18)
    c.fillStyle='#344356'
    c.fillRect(w-10,0,10,h)
    c.fillRect(0,h-7,w,7)
    for (let j=0; j<8; j++) {
      c.beginPath()
      c.arc(20+j*137,h-25,5,0,TAU)
      c.strokeStyle='#61584a'
      c.lineWidth=3
      c.stroke()
    }
  })
}

// A hand-built studio reflection for chrome trim, with sky, dark water and sunlight.
function metalEnvironment() {
  const faces = []
  for(let i=0;i<6;i++){
    const map=canvasTexture(64,64,(c,w,h)=>{
      const gradient=c.createLinearGradient(0,0,0,h)
      for (const [at,col] of [[0,'#578ab7'],[.4,'#e6f8ff'],[.48,'#ffffff'],[.5,'#1e3e53'],[.68,'#0b5465'],[1,'#96d6d7']]) gradient.addColorStop(at,col)
      c.fillStyle=i===2?'#bddcff':i===3?'#285458':gradient
      c.fillRect(0,0,w,h)
    })
    faces.push(map.image)
  }
  const tex=new T.CubeTexture(faces)
  tex.colorSpace=T.SRGBColorSpace
  tex.needsUpdate=true
  return tex
}

function materials() {
  const make = (color, roughness=.45, extra={}) => new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide,...extra})
  const metalEnv=metalEnvironment()
  const steel=make(0xdee5e9,.18,{metalness:.76,envMap:metalEnv})
  const glass=make(0x102632,.145,{metalness:.38,envMap:metalEnv,envMapIntensity:.52})
  const hullMap=canvasTexture(32,1024,(c,w,h)=>{
    for(const [y,col] of [[0,'#133047'],[.39,'#1d3951'],[.424,'#fff9e9'],[.442,'#103146'],[.457,'#faf9f2'],[.865,'#d0d6d7'],[.888,'#1d3a51'],[.935,'#fffbf6']]){
      c.fillStyle=col
      c.fillRect(0,0,w,(1-y)*h)
    }
  })
  return {
    hull:make(0xffffff,.24,{map:hullMap}), white:make(0xf9f8f1,.26), ivory:make(0xe8e3d9,.49), steel, glass,
    navy:make(0x122c41,.38), seam:make(0x525960,.53), teak:make(0xfff4e7,.57,{map:plankMap()}),
    trim:make(0xb9804a,.5), leather:make(0x985227,.74), cable:make(0x565963,.55),
    rope:make(0xdfd3ad,.68), upholstery:make(0x34566c,.88),
    red:make(0xe84427,.61), black:make(0x162630,.5)
  }
}

function hull(group,m) {
  const bow = -7.14, stern = 6.21
  function sidePoint(sign,z,v){
    const bend = 1 - v
    return [sign*beam(z)*Math.sqrt(1-bend**3.5), mix(-.94+.95*(z/7.15)**4,deckHeight(z),v),
      z-(.94*smooth(4,stern,z)-.48*smooth(-5,bow,z))*bend**2]
  }
  for(const s of sides) {
    mesh(group,surfaceGrid(120,42,(u,v)=>{
      const z=mix(bow,stern,u), [x,y,p]=sidePoint(s,z,v)
      return [x,y,p,u,clamp(.571+.43*y/deckHeight(z),.001,.999)]
    }),m.hull)
    const toe = []
    for(let i=0;i<=32;i++){
      const z=mix(bow,stern,i/32)
      toe.push([s*beam(z), deckHeight(z),z])
    }
    tube(group,m.white,toe,.063,84)
    tube(group,m.steel,toe.map(([x,y,z])=>[x,y+.044,z]),.026,84)
    for (const [a,b] of [[-4.15,-2.87],[-2.58,-1.26],[-.31,1.73],[2.9,4.45]]){
      mesh(group,surfaceGrid(26,6,(u,v)=>{
        const z=mix(a,b,u)+(v-.5)*.14
        const y=.751+deckHeight(z)-1.44+.199*v
        return [s*(beam(z)*Math.sqrt(1-((deckHeight(z)-y)/(deckHeight(z)+.94-.95*(z/7.15)**4))**3.5)+.007),y,z]
      }),m.glass)
    }
  }
  for(const z of [bow,stern]) {
    mesh(group,surfaceGrid(14,48,(u,v)=>{
      const [x,y,p]=sidePoint(1,z,v)
      return [x*(2*u-1),y,p,u,clamp(.571+.43*y/deckHeight(z),.001,.999)]
    }),m.hull)
  }
  mesh(group,surfaceGrid(32,124,(u,v)=>{
    const z=mix(bow,stern,v), x=beam(z)*(2*u-1)
    return [x, deckHeight(z), z, x/3.36, z/6.5]
  }),m.teak)
  box(group,m.navy,[0,-1.5,.3],[.18,1.88,1.64]).rotation.x=-.13
  ellipsoid(group,m.navy,[0,-2.4,.4],[.29,.186,1.21])
  for (const s of sides) box(group,m.black,[s*.85,-.88,4.76],[.094,1.75,.6]).rotation.z=s*.18

  // Swim platform, steps and fold-out boarding ladder.
  box(group,m.white,[0,.348,6.45],[3.19,.143,.95])
  box(group,m.teak,[0,.434,6.46],[3.07,.035,.868])
  for (let j=0;j<4;j++) {
    const y=.58+j*.286,z=6.56-j*.113
    box(group,m.white,[1.01,y,z],[.82,.2,.295])
    box(group,m.trim,[1.01,y+.112,z],[.8,.036,.29])
  }
  for(const x of [-1.41,-.98]) rod(group,m.steel,[x,.445,6.79],[x,-.84,6.96],.032)
  for(let i=0;i<4;i++) rod(group,m.steel,[-1.41,.31-.32*i,6.81+.043*i],[-.98,.31-.32*i,6.81+.043*i],.025)
  const sign=canvasTexture(1024,192,(c,w,h)=>{
    c.font='500 121px Georgia, serif'
    c.textAlign='center'
    c.textBaseline='middle'
    c.fillStyle='#092038'
    c.fillText('M I L E S   A W A Y',w/2,h*.52,w*.94)
  })
  const name = mesh(group,new T.PlaneGeometry(1.935,.365),new T.MeshStandardMaterial({map:sign,transparent:true,alphaTest:.25}),[-.42,.998,6.17])
  name.rotation.x=-.19
}

function rounded(group,mat,pos,size,r=.06){
  const [w,h,d] = size
  const shape = new T.Shape()
  const a = w*.5, b = h*.5
  shape.moveTo(-a+r,-b)
  shape.lineTo(a-r,-b)
  shape.quadraticCurveTo(a,-b,a,-b+r)
  shape.lineTo(a,b-r)
  shape.quadraticCurveTo(a,b,a-r,b)
  shape.lineTo(-a+r,b)
  shape.quadraticCurveTo(-a,b,-a,b-r)
  shape.lineTo(-a,-b+r)
  shape.quadraticCurveTo(-a,-b,-a+r,-b)
  const geo = new T.ExtrudeGeometry(shape,{depth:d,bevelSize:.015,bevelThickness:.018,bevelSegments:3,curveSegments:5})
  return mesh(group,geo.translate(0,0,-d*.5),mat,pos)
}

function cockpit(group,m) {
  // Sloped coachroof with a continuous ribbon of tinted glazing.
  const sections = [[-4.46,.57,1.55],[-3.01,1.048,1.88],[-1.4,1.27,2.01],[.6,1.44,2.09],[1.84,1.37,2.08]]
  for(let i=1;i<sections.length;i++) {
    const [z0,w0,y0]=sections[i-1], [z1,w1,y1]=sections[i]
    for(const side of sides) {
      for(const [a,b,mat] of [[0,.56,m.white],[.56,.913,i===1?m.white:m.glass],[.913,1,m.white]]) {
        mesh(group,surfaceGrid(10,4,(u,v)=>{
          const z=mix(z0,z1,u), f=mix(a,b,v)
          return [side*(mix(w0,w1,u)+.18*(1-f)),mix(deckHeight(z)-.035,mix(y0,y1,u),f),z]
        }),mat)
      }
      rod(group,m.white,[side*w0,y0,z0],[side*w1,y1,z1],.045)
    }
    mesh(group,surfaceGrid(20,10,(u,v)=>{
      const f=2*u-1
      return [mix(w0,w1,v)*f, mix(y0,y1,v)+.068*(1-f*f),mix(z0,z1,v)]
    }),m.white)
  }
  rounded(group,m.white,[0,1.714,1.805],[2.8,.711,.096])
  rounded(group,m.navy,[0,1.79,1.888],[.989,.69,.069])
  rounded(group,m.trim,[0,1.788,1.93],[.85,.645,.053])
  for(let i=0;i<5;i++) box(group,m.leather,[0,1.59+.1*i,1.962],[.8,.028,.02])
  for(const [z,y,angle] of [[-2.63,1.983,-.074],[-.56,2.139,-.04],[1.17,2.18,.008],[-5.1,1.55,.061]]){
    const frame=box(group,m.steel,[0,y,z],[.86,.052,.73])
    frame.rotation.x=angle
    box(group,m.glass,[0,y+.024,z],[.778,.047,.659]).rotation.x=angle
  }
  for(const side of sides) {
    tube(group,m.steel,[[side*.94,1.89,-3.01],[side*.99,2.065,-2.81],[side*1.18,2.192,-.5],[side*1.22,2.235,1.38],[side*1.22,2.1,1.56]],.028)
    rounded(group,m.white,[side*1.65,1.70,3.01],[.263,.76,2.72])
    rounded(group,m.ivory,[side*1.29,1.60,3.06],[.738,.45,2.53])
    rounded(group,m.upholstery,[side*1.24,1.899,3.10],[.67,.149,2.38])
    rounded(group,m.upholstery,[side*1.519,2.048,3.12],[.146,.35,2.31]).rotation.z=-side*.16
    for(const z of [1.954,4.07]) {
      const x=side*1.687
      rod(group,m.steel,[x,2.101,z],[x,2.306,z],.113,.084,20)
      rod(group,m.black,[x,2.268,z],[x,2.33,z],.12,.121,20)
      for(let i=0;i<3;i++) rod(group,m.rope,[x,2.13+.028*i,z],[x,2.155+.028*i,z],.113,.113,20)
    }
    const x=side*1.026, z=5.177
    rounded(group,m.white,[x,1.93,z-.25],[.305,.88,.281])
    rounded(group,m.black,[x,2.36,z-.22],[.44,.235,.22]).rotation.x=-.24
    rounded(group,m.glass,[x,2.372,z-.09],[.362,.158,.026]).rotation.x=-.24
    mesh(group,new T.TorusGeometry(.534,.026,10,64),m.leather,[x,2.173,z])
    rod(group,m.steel,[x,2.173,z-.17],[x,2.173,z+.052],.084,.064)
    for(let i=0;i<8;i++) {
      const a=i*TAU/8
      rod(group,m.steel,[x,2.173,z],[x+.53*Math.cos(a),2.173+.53*Math.sin(a),z],.013,.01)
    }
    rod(group,m.ivory,[x-.074,2.703,z],[x+.074,2.703,z],.028)
    rounded(group,m.white,[side*1.186,1.72,5.94],[.78,.354,.379])
    rounded(group,m.ivory,[side*1.186,1.947,5.94],[.812,.094,.415],.046)
  }
  rod(group,m.steel,[0,1.43,3.242],[0,2.025,3.242],.074)
  rounded(group,m.trim,[0,2.061,3.242],[.704,.068,1.49],.03)
  for(const x of [-.27,.27]) box(group,m.leather,[x,2.102,3.242],[.028,.025,1.487])
}

function rig(group,m) {
  const top=17.49
  rod(group,m.white,[0,1.41,mastZ],[0,top,mastZ],.129,.069,20)
  rod(group,m.steel,[0,top,mastZ],[0,top+.43,mastZ],.026,.013)
  rod(group,m.steel,[0,17.16,mastZ],[0,1.74,-7.081],.024)
  for (const s of sides) {
    const rail = [], low = []
    for(const z of [-7.04,-6.38,-5.18,-3.91,-2.55,-1.03,.51,2.064,3.57,4.85,6.12]){
      const x = s*(beam(z)-.045), y = deckHeight(z), h = y+.694
      rod(group,m.steel,[x,y,z],[x,h,z],.026,.019)
      rod(group,m.steel,[x,y,z],[x,y+.077,z],.057,.045)
      rail.push([x,h,z])
      low.push([x,h-.31,z])
    }
    tube(group,m.steel,rail,.014,72)
    tube(group,m.cable,low,.009,72)
    tube(group,m.steel,rail.slice(0,3),.028,22)
    const sternRail = rail.slice(-2)
    sternRail.push([s*1.513,2.298,6.232],[s*.739,2.272,6.232],[s*.667,1.602,6.192])
    tube(group,m.steel,sternRail,.027)
    rod(group,m.steel,[0,top-.05,mastZ],[s*1.356,1.74,6.126],.0125)
    for (const [y,w] of [[7.43,1.65],[12.167,1.135]]){
      rod(group,m.white,[0,y,mastZ],[s*w,y+.172,mastZ+.31],.058,.033)
      rod(group,m.steel,[s*w,y+.172,mastZ+.31],[0,y+4.792,mastZ],.012)
      rod(group,m.steel,[s*w,y+.172,mastZ+.31],[s*2.028,1.39,-.337],.014)
    }
    rod(group,m.cable,[s*.146,1.759,mastZ],[s*.094,17.35,mastZ],.019)
    rod(group,m.rope,[s*.18,1.99,mastZ],[s*1.634,2.23,1.954],.021)
    for(const z of [-5.55,-1.74,4.763,5.81]){
      const x = s*(beam(z)-.237), y = deckHeight(z)
      rod(group,m.steel,[x,y,z],[x,y+.104,z],.045)
      rod(group,m.steel,[x,y+.104,z-.163],[x,y+.104,z+.163],.031)
    }
  }
  tube(group,m.steel,[[-.45,2.326,-6.5],[0,2.396,-7.348],[.45,2.326,-6.5]],.026)
  rod(group,m.steel,[0,1.57,-6.85],[0,1.688,-7.501],.046)
  rod(group,m.steel,[-1.191,1.73,6.19],[-1.191,3.702,6.688],.029)
  mesh(group,new T.TorusGeometry(.295,.074,12,32),m.red,[1.347,2.15,6.268])
  for(let i=0;i<4;i++){
    const a=i*Math.PI/2
    const grip=mesh(group,new T.TorusGeometry(.295,.079,18,12,.291),m.ivory,[1.347,2.15,6.268])
    grip.rotation.z=a-.146
  }
}

function sail(group,jib) {
  const cols=38, rows=64
  const geo=surfaceGrid(cols,rows,()=>[0,0,0])
  const mat = new T.MeshStandardMaterial({
    map: clothMap(jib), color:0xfffcf3, side:T.DoubleSide, roughness:.92,
    emissive:0xfbe6cd, emissiveIntensity:.22,
  })
  const sail=mesh(group,geo,mat)
  sail.frustumCulled=false
  const p=geo.getAttribute('position')
  p.setUsage(T.DynamicDrawUsage)
  function update(angle, power, t, light) {
    const sign=Math.tanh(angle*8)
    const pull=Math.sin(angle), aft=Math.cos(angle)
    mat.emissiveIntensity=.011+.204*light
    for(let j=0;j<=rows;j++){
      const v=j/rows, top=1-v, f=top**.86
      const stretch=jib ? 5.08 * top : .16 + 5.584 * f
      const twist=angle*(1+v*.19)
      const gust = .016*Math.sin(20*v+3*t) + .006*Math.sin(61*v-4*t)
      for(let i=0;i<=cols;i++){
        const u=i/cols
        const belly=Math.sin(Math.PI * u**.83)*stretch*(.04+power*.118+gust*.43)
        const flutter=gust*(.72+u*1.95)*top*power
        let x,y,z
        if(jib) {
          x=sign*(belly*1.235+flutter*u)+pull*stretch*u*.417
          // The high-cut foot rises from the forestay to the sheet attachment.
          y=mix(3.48,16.877,v)+top*(1.85*u+.23*Math.sin(Math.PI*u))
          z=mix(-6.431,-1.426,v)+stretch*u*(.87+.13*aft)
        } else {
          x=Math.sin(twist)*stretch*u+Math.cos(twist)*sign*belly+flutter*u
          y=3.518+13.62*v+u*.135*top
          z=mastZ+.137+Math.cos(twist)*stretch*u-Math.sin(twist)*sign*belly
        }
        const wrinkle=.019*Math.sin(v*31.77+u*2.8)*Math.exp(-u*7)+.014*Math.sin(59*u-24*v+t*.794)*Math.exp(-v*8)
        p.setXYZ(j*(cols+1)+i,x+top*wrinkle,y,z)
      }
    }
    p.needsUpdate=true
    geo.computeVertexNormals()
  }
  return { update, point: (u,v)=>new T.Vector3().fromBufferAttribute(p,Math.round(v*rows)*(cols+1)+Math.round(u*cols)) }
}

export function makeYacht(scene){
  const yacht=new T.Group(), hardware=new T.Group(), under=new T.Group()
  scene.add(yacht)
  yacht.add(hardware,under)
  const m=materials()
  hull(under,m)
  cockpit(hardware,m)
  rig(hardware,m)
  batch(hardware)
  batch(under)
  under.children.forEach(o=>o.layers.enable(2))
  const main=sail(yacht,false), jib=sail(yacht,true)
  const boom=new T.Group()
  yacht.add(boom)
  boom.position.set(0,3.349,mastZ+.112)
  rounded(boom,m.white,[0,.04,2.849],[.178,.192,5.742]).rotation.x=-.019
  box(boom,m.navy,[0,.165,2.877],[.199,.125,5.765]).rotation.x=-.019
  rod(boom,m.steel,[0,-1.017,0],[0,-.061,1.891],.041)
  const flag=mesh(yacht,surfaceGrid(20,7,()=>[0,0,0]),m.red)
  flag.frustumCulled=false
  const line=rod(yacht,m.rope,[0,0,0],[0,1,0],.017)
  const sheet=rod(yacht,m.rope,[0,0,0],[0,1,0],.018)
  function connect(rod,a,b){
    rod.position.copy(a).lerp(b,.5)
    rod.scale.y=a.distanceTo(b)
    rod.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize())
  }
  const lights = new T.Group()
  yacht.add(lights)
  const amber=new T.MeshBasicMaterial({color:0xffe1ac})
  for (const side of sides) {
    const nav=new T.MeshBasicMaterial({color:side===1?0x48ffb0:0xff5939})
    ellipsoid(lights,nav,[side*.514,2.343,-6.34],[.057,.074,.11])
    for(const z of [2.34,3.66]) box(lights,amber,[side*1.362,1.586,z],[.036,.094,.29])
  }
  ellipsoid(lights,amber,[0,17.541,mastZ],[.057,.06,.06])
  const lamp=new T.PointLight(0xffb76c, 0, 6)
  lamp.position.set(0,2.909,3.227)
  yacht.add(lamp)
  let angle, heave=0, roll=0, pitch=0
  function update(sim,env,waves,dt,t,day) {
    const {x,z,heading}=sim
    const c=Math.cos(heading), s=Math.sin(heading)
    const sample=(dx,dz)=>surface(waves,x+c*dx-s*dz,z+s*dx+c*dz)
    const w=env.direction*DEG-heading
    const power=clamp(env.wind/13)
    const target=-Math.tanh(Math.sin(w)*7)*(.147+.93*(1-Math.cos(w))*.5)*(.42+.58*power)
    angle=approach(angle??target,target,dt,1.62)
    const fore=sample(0,-4.75), aft=sample(0,4.75)
    const port=sample(-1.87,0), starboard=sample(1.87,0)
    heave=approach(heave,(sample(0,0)*2+fore+aft+port+starboard)/6,dt,4.3)
    roll=approach(roll,clamp((starboard-port)*.164+Math.sin(w)*power*sim.speed*.008,-.31,.31),dt,2.3)
    pitch=approach(pitch,clamp((fore-aft)*.093,-.21,.21),dt,2.54)
    yacht.position.set(x,heave,z)
    yacht.rotation.set(pitch,-heading,roll,'YXZ')
    boom.rotation.y=angle
    main.update(angle,power,t,day)
    jib.update(angle,power,t,day)
    connect(line,jib.point(1,0),new T.Vector3(Math.tanh(angle*8)*1.647,2.225,1.952))
    connect(sheet,main.point(.85,0),new T.Vector3(0,2.081,1.62))
    const p=flag.geometry.attributes.position
    for(let j=0;j<=7;j++) for(let i=0;i<=20;i++){
      const u=i/20, v=j/7
      const flutter=Math.sin(6*u-4*t+.5*v)*u*.129
      p.setXYZ(j*21+i,-1.191-Math.sin(w)*u*power+flutter*Math.cos(w),3.13+v*.535-u*(.63-.56*power)+flutter*.33,
        6.537+.135*v+Math.cos(w)*u*power+flutter*Math.sin(w))
    }
    p.needsUpdate=true
    flag.geometry.computeVertexNormals()
    lamp.intensity=(1-day)*6.75
    lights.visible=day<.6
    m.steel.envMapIntensity=.18+day*.82
    m.glass.envMapIntensity=.05+day*.42
    yacht.updateMatrixWorld()
  }
  return { yacht, update }
}
