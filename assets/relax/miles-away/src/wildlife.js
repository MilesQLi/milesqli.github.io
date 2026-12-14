import * as T from 'three'
import { TAU, smooth, clamp, mix, randomStream, mod, surface } from './math.js'
import { mesh, ellipsoid, rod, surfaceGrid, batch } from './geometry.js'

const skin=(color,roughness=.53)=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide})

function gullModel() {
  const bird=new T.Group(), body=new T.Group()
  const white=skin(0xe7e6e0), gold=skin(0xd59b47), tips=skin(0x26323b)
  bird.add(body)
  ellipsoid(body,white,[0,0,0],[.093,.092,.273])
  ellipsoid(body,white,[0,.078,-.215],[.075,.078,.106])
  rod(body,gold,[0,.073,-.279],[0,.047,-.419],.027,.005)
  mesh(body,surfaceGrid(5,4,(u,v)=>[(u-.5)*(.115+.209*v),.015+v*.019,.14+v*.257]),white)
  batch(body)
  const wings=[]
  for (const side of [-1,1]){
    const wing=new T.Group()
    bird.add(wing)
    for(const [mat,a,b] of [[white,0,.76],[tips,.76,1]]) {
      mesh(wing,surfaceGrid(9,24,(u,v)=>{
        const f=mix(a,b,v)
        const width=(.292-.13*f)*Math.sqrt(1-f**6)
        const tip=smooth(.44,1,f)
        const feather=Math.cos(33*f)*.013*u**3
        return [side*(.05+f*.78),.159*Math.sin(f*3.751)+.042*Math.sin(u*Math.PI)-.024,
          -.262+tip*.295+(u*width)+feather]
      }),mat)
    }
    wings.push(wing)
  }
  return {bird,wings}
}

function dolphinModel() {
  const body=new T.Group(), back=skin(0x486273,.271)
  const curve=new T.CatmullRomCurve3([
    [-1.43,.027,.047],[-1.214,.061,.05],[-1.124,.097,.124],[-.939,.198,.168],
    [-.56,.267,.217],[-.19,.287,.22],[.184,.243,.188],[.644,.139,.112],
    [1.02,.086,.062],[1.316,.034,.056],
  ].map(p=>new T.Vector3(...p)))
  const hull=surfaceGrid(32,58,(u,v)=>{
    const {x:z,y:r,z:w}=curve.getPoint(v)
    return [Math.cos(u*TAU)*w,r*Math.sin(u*TAU)+.055*Math.cos((v-.32)*5),z]
  })
  const tint=[]
  const top=new T.Color(0x385365), pale=new T.Color(0xd6e0df)
  for(let i=0;i<hull.attributes.position.count;i++){
    const y=hull.attributes.position.getY(i)
    const c=top.clone().lerp(pale,smooth(.07,-.16,y))
    tint.push(c.r,c.g,c.b)
  }
  hull.setAttribute('color',new T.Float32BufferAttribute(tint,3))
  mesh(body,hull,new T.MeshStandardMaterial({roughness:.242,vertexColors:true,side:T.DoubleSide}))
  mesh(body,surfaceGrid(8,12,(u,v)=>[(u-.5)*.068*(1-v),.235+.335*v,.04+.4*v**1.37+.416*u*(1-v)**1.29]),back)
  const eye=skin(0x0c1a23)
  for(const side of [-1,1]){
    ellipsoid(body,eye,[side*.172,.062,-.927],[.024,.024,.033])
    mesh(body,surfaceGrid(10,14,(u,v)=>[side*(.162+.331*v),-.039-.294*v-.058*Math.sin(Math.PI*v),
      -.65+v*.481+.208*u*(1-v**2)]),back)
    mesh(body,surfaceGrid(12,14,(u,v)=>[side*.436*v,-.011-.06*v*v,
      1.01+.42*v**1.32+u*.298*Math.sqrt(1-v)]),back)
  }
  batch(body)
  body.traverse(o=>o.layers.enable(2))
  const skeleton=body.children.map(m=>({position:m.geometry.attributes.position,neutral:m.geometry.attributes.position.array.slice()}))
  function bend(phase){
    for (const {position,neutral} of skeleton) {
      for(let i=0;i<position.count;i++){
        const z=neutral[3*i+2]
        position.setY(i,neutral[3*i+1]+.259*smooth(-.18,1.46,z)*Math.sin(phase-z*1.48))
      }
      position.needsUpdate=true
    }
  }
  return {body,bend}
}

function shoal(scene,random) {
  const geo=surfaceGrid(16,20,(u,v)=>{
    const body=Math.sin(Math.min(1,v/.859)*Math.PI)**.637
    const tail=smooth(.75,1,v)
    return [Math.sin(u*TAU)*(.055*body+.01*tail),Math.cos(u*TAU)*(.122*body+.082*tail),v*.478-.246]
  })
  const mat=new T.MeshStandardMaterial({color:0xffffff,roughness:.285,metalness:.14,side:T.DoubleSide,vertexColors:true})
  const scales=[]
  for(let i=0;i<geo.attributes.position.count;i++){
    const a=geo.attributes.uv.getY(i), u=geo.attributes.uv.getX(i)
    const stripe=(a>.082 && a<.172 || a>.36&&a<.456 || a>.591&&a<.666)
    const c=new T.Color(stripe?0x1b3546:a>.739?0xffbd26:0xfff0b6)
    c.multiplyScalar(.883-.18*Math.cos(u*TAU))
    scales.push(...c.toArray())
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(scales,3))
  const school=new T.InstancedMesh(geo,mat,93)
  const temp=new T.Object3D()
  const fish=Array.from({length:school.count},(_,i)=>({
    x:random()*7-3.5,z:random()*6-3,y:-1.75-random()*5.25,phase:random()*TAU,size:.47+random()*.921,
    id:i%3,
  }))
  school.layers.enable(2)
  school.frustumCulled=false
  scene.add(school)
  let centerX=0,centerZ=0
  return (t,env,focus,diving,dt)=>{
    if (!diving) {
      centerX=focus.x
      centerZ=focus.z
    } else if(Math.hypot(focus.x-centerX,focus.z-centerZ)>14) {
      centerX=T.MathUtils.damp(centerX,focus.x, .29, dt)
      centerZ=T.MathUtils.damp(centerZ,focus.z, .29, dt)
    }
    const count=Math.ceil(fish.length*env.wildlife)
    school.count=count
    for(let i=0;i<count;i++){
      const f=fish[i], a=t*(.178+f.id*.027)+f.id*1.82+f.phase*.064
      const r=5.5+f.id*3.9
      temp.position.set(centerX+Math.sin(a)*r+f.x, f.y+.259*Math.sin(1.13*t+f.phase),centerZ-Math.cos(a)*r+f.z)
      temp.rotation.set(Math.sin(a+f.phase)*.161,-a-Math.PI*.5+Math.sin(t*7.92+f.phase)*.181,.09*Math.sin(t+f.phase))
      temp.scale.setScalar(f.size*clamp(fish.length*env.wildlife-i))
      temp.updateMatrix()
      school.setMatrixAt(i,temp.matrix)
    }
    school.instanceMatrix.needsUpdate=true
  }
}

// Ballistic droplets follow the hull and the dolphins' water entries.
function spray(scene,random) {
  const n=488, points=new Float32Array(n*3).fill(-100)
  const velocity=new Float32Array(n*3)
  const geometry=new T.BufferGeometry()
  const positions=new T.BufferAttribute(points,3).setUsage(T.DynamicDrawUsage)
  geometry.setAttribute('position',positions)
  const material=new T.PointsMaterial({color:0xeffaff,size:.039,transparent:true,depthWrite:false})
  const drops=new T.Points(geometry,material)
  drops.frustumCulled=false
  scene.add(drops)
  let cursor=0
  function burst(x,y,z,energy,count){
    for(let i=0;i<count;i++){
      const j=cursor*3
      cursor=(cursor+1)%n
      points[j]=x
      points[j+1]=y
      points[j+2]=z
      velocity[j]=(random()-.5)*energy
      velocity[j+1]=random()*energy
      velocity[j+2]=(random()-.5)*energy
    }
  }
  function update(dt,sim,day,waves,env){
    const speed=clamp(sim.speed/8)
    const factor=speed*clamp(env.height*2.4)
    material.opacity=factor*.157*day+day*.442+.034
    const s=Math.sin(sim.heading),c=Math.cos(sim.heading)
    for(const side of [-1,1]){
      const z=4.4+random()*.58
      const x=sim.x+s*z+c*side*1.25
      const p=sim.z-c*z+s*side*1.25
      burst(x,surface(waves,x,p)+.1,p,2.45*factor,Math.floor(factor*dt*211+random()))
    }
    for(let i=0;i<points.length;i+=3) {
      if(points[i+1]<-2.2) continue
      velocity[i+1]-=9.81*dt
      for(let j=0;j<3;j++)points[i+j]+=velocity[i+j]*dt
    }
    positions.needsUpdate=true
  }
  return {burst,update}
}

export function makeWildlife(scene) {
  const random=randomStream(297)
  const birds=Array.from({length:11},(_,i)=>{
    const {bird,wings}=gullModel()
    scene.add(bird)
    return {bird,wings,phase:random()*TAU,index:i}
  })
  const dolphins=Array.from({length:4},()=>{
    const dolphin=dolphinModel()
    scene.add(dolphin.body)
    return dolphin
  })
  const fish=shoal(scene,random)
  const mist=spray(scene,random)
  let passage=5.24, interval=28
  function update(t,sim,env,waves,focus,day,dt) {
    const abundance=env.wildlife*smooth(.04,.69,day)
    for(const {bird,wings,phase,index} of birds){
      const flock=index<6?0:1
      const amount=smooth(0,.13,abundance-index*.075)
      bird.visible=amount>.01
      if(!bird.visible) continue
      const a=t*(flock?.096:.072)+phase*.062+(flock?.43:-1.57)
      const r=flock?69+index*1.72:61+Math.sin(phase)*6.5
      bird.position.set(sim.x+Math.sin(a)*r,15+Math.sin(t*.54+phase)*2.12+index*.85,sim.z-Math.cos(a)*r)
      bird.rotation.set(-.09*Math.cos(t*.54+phase),-a-Math.PI/2,.25*Math.sin(t*.19+phase),'YXZ')
      const flap=.525*Math.sin(t*9.675+phase)*smooth(.45,.94,Math.sin(t*.9+phase))+.078
      wings[0].rotation.z=-flap
      wings[1].rotation.z=flap
      bird.scale.setScalar(amount)
    }
    passage+=dt
    if(passage>=interval) {
      passage-=interval
      interval=17+47*(1-env.wildlife)
    }
    for(let i=0;i<dolphins.length;i++){
      const dolphin=dolphins[i]
      const {body,bend}=dolphin
      const age=passage-i*.91
      const amount=smooth(.04,.26,abundance-i*.143)*smooth(.0,1.,age)*smooth(12.,10.,age)
      body.visible=amount>.005
      if(!body.visible) { dolphin.last=null; continue }
      const phase=age*(1.91+i*.067)
      const jump=Math.sin(phase)
      const forward=age*2.46-8.18-i*.78
      const side=7.63+i*1.94+Math.sin(.87*age+i)
      const x=sim.x+Math.cos(sim.heading)*side+Math.sin(sim.heading)*forward
      const z=sim.z+Math.sin(sim.heading)*side-Math.cos(sim.heading)*forward
      const depth=1.256*jump-.409-(1-amount)*5
      const height=surface(waves,x,z)+depth
      if(dolphin.last!=null && depth*dolphin.last<0) mist.burst(x,height,z,3.24,72)
      dolphin.last=depth
      body.position.set(x,height,z)
      body.rotation.set(.638*Math.cos(phase),-sim.heading-.19*Math.cos(.87*age+i),.208*Math.cos(age*.74),'YXZ')
      body.scale.setScalar(.945-i*.028)
      bend(1.61*phase)
    }
    fish(t,env,focus,sim.mode==='swim',dt)
    mist.update(dt,sim,day,waves,env)
  }
  return {update}
}
