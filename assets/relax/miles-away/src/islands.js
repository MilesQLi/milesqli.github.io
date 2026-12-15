import * as T from 'three'
import { clamp, smooth, randomStream, TAU, difference, mix, approach } from './math.js'
import { surfaceGrid, mesh } from './geometry.js'

// The shoreline and collision boundary use the same polar profile.
function coastFactor(a, seed) {
  return .932 + .054*Math.cos(3*a+seed) + .048*Math.sin(a*5+seed*.7)+.032*Math.cos(a*8-seed)
}

const offshoreSlope=.202*2.52

function terrain(seed, alpine, detailMap) {
  const rand=randomStream(seed*7137)
  const group=new T.Group()
  const peaks=Array.from({length:alpine?7:3},(_,i)=>{
    const a=rand()*TAU,r=i===0?.15:.1+rand()*.53
    return [r*Math.sin(a),r*Math.cos(a),.33+rand()*.316,i===0?.781:.26+rand()*.48]
  })
  function height(x,z) {
    const a=Math.atan2(z,x), r=Math.hypot(x,z)/coastFactor(a,seed)
    const beach=(1-r)*.202
    if(r>1) return (1-r)*offshoreSlope
    let max=0
    for(const [u,v,w,h] of peaks) {
      const dx=(x-u),dz=(z-v)
      const d=Math.sqrt(dx*dx+dz*dz)
      max=Math.max(max,h*Math.max(0,1-d/w)**1.38)
    }
    const detail=Math.sin(39*x+4*Math.sin(z*14))*Math.sin(36*z+3.6*Math.cos(24*x))
    const ridges=Math.abs(Math.cos(x*28+4*Math.sin(z*9))+Math.sin(z*31+4*Math.cos(x*14)))
    return beach + smooth(.91,.59,r)*(max*(alpine?.663:.092) *(.845+detail*.053+ridges*.061)
      + (detail+.98)*.009 + ridges*.012)
  }
  const colorMat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1})
  colorMat.onBeforeCompile=shader=>{
    shader.uniforms.forest={value:detailMap}
    shader.vertexShader='varying vec3 islandPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n islandPoint=position;')
    shader.fragmentShader='varying vec3 islandPoint; uniform sampler2D forest;\n'+shader.fragmentShader.replace(
      '#include <color_fragment>', `#include <color_fragment>
      vec2 p=islandPoint.xz+islandPoint.y*vec2(.347,.687);
      vec4 large=texture2D(forest,p*.87);
      vec4 small=texture2D(forest,p*5.03);
      float ridge=texture2D(forest,islandPoint.xz*vec2(3.1,.616)+islandPoint.y*.26).b;
      vec3 variation=mix(vec3(.58,.617,.469),vec3(1.13,1.16,1.04),large.b);
      diffuseColor.rgb*=mix(vec3(1.),variation*(.52+.59*small.b+.31*ridge),smoothstep(.014,.05,islandPoint.y));
      diffuseColor.rgb*=.759+.469*small.a;`)
  }
  const geometry=surfaceGrid(174,104,(u,v)=>{
    const a=u*TAU,r=v<.86?v/.86:1+((v-.86)/.14)**2*.58
    const x=Math.cos(a)*r*coastFactor(a,seed)
    const z=Math.sin(a)*r*coastFactor(a,seed)
    return [x,height(x,z),z]
  })
  const colors=[]
  const {position,normal}=geometry.attributes
  for(let i=0;i<position.count;i++){
    const y=position.getY(i)
    const steep=1-Math.abs(normal.getY(i))
    const sand=new T.Color(y<-.014?0xd2c496:0xffedc5)
    const forest=new T.Color(0x57772e).lerp(new T.Color(0x123f2c),rand())
    const cliff=new T.Color(0x323b2d).lerp(new T.Color(0x736e58),rand())
    const color=sand.lerp(forest.lerp(cliff,smooth(.26,.64,steep)),smooth(.012,.026,y+rand()*.008))
    color.multiplyScalar(.77+rand()*.32)
    colors.push(...color.toArray())
  }
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geometry.computeBoundingBox()
  group.userData.peak=geometry.boundingBox.max.y
  mesh(group,geometry,colorMat).layers.enable(2)

  const verts=[], normals=[], tints=[], faces=[]
  function patch(geo,color) {
    const start=verts.length/3
    const {position,normal}=geo.attributes
    for (let i=0;i<position.count;i++){
      verts.push(position.getX(i),position.getY(i),position.getZ(i))
      normals.push(normal.getX(i),normal.getY(i),normal.getZ(i))
      tints.push(color.r,color.g,color.b)
    }
    if(geo.index) for(const i of geo.index.array) faces.push(start+i)
    else for(let i=0;i<position.count;i++) faces.push(start+i)
    geo.dispose()
  }
  const foliage=new T.SphereGeometry(1,7,5)
  const rock=new T.IcosahedronGeometry(1,2)
  const leafNoise=randomStream(seed*9401)
  for(let i=0;i<2240;i++) {
    const a=TAU*rand(),r=Math.sqrt(rand())*.87
    const x=Math.cos(a)*r,z=Math.sin(a)*r
    const h=height(x,z)
    if(h<.021 || Math.abs(height(x+.02,z)-h)>.022) continue
    const w=.005+.019*rand()
    const leafColor=new T.Color(0x1e4829).lerp(new T.Color(0x91a543),rand()**2)
    const canopy=foliage.clone().scale(w*1.25,w*(.871+rand()*.63),w).translate(x,h,z)
    const p=canopy.attributes.position
    for(let k=0;k<p.count;k++) {
      const xx=p.getX(k),zz=p.getZ(k)
      p.setY(k,p.getY(k)+w*.31*Math.sin(xx*988+zz*854))
    }
    canopy.computeVertexNormals()
    const start=tints.length
    patch(canopy,leafColor)
    for(let k=start;k<tints.length;k+=3) {
      const shade=.42+.792*leafNoise()
      tints[k]*=shade
      tints[k+1]*=shade
      tints[k+2]*=shade
    }
  }
  for(let i=0;i<126;i++){
    const a=rand()*TAU,r=coastFactor(a,seed)*(.91+rand()*.138)
    const x=r*Math.cos(a), z=r*Math.sin(a), w=.008+rand()**3*.045
    patch(rock.clone().rotateY(rand()*6).scale(w*1.38,w*.96,w).translate(x,height(x,z),z),new T.Color(0x8e826f).multiplyScalar(.52+rand()*.69))
  }
  for(let i=0;i<66;i++){
    const a=rand()*TAU,r=coastFactor(a,seed)*(.804+rand()*.126)
    const x=r*Math.cos(a),z=r*Math.sin(a),h=height(x,z)
    const size=(.061+rand()*.067)*(alpine?.812:1.28)
    const dx=size*(rand()-.5)*.77,dz=size*(rand()-.5)*.77
    const ctr=new T.Vector3(x+dx,h+size,z+dz)
    const path=new T.QuadraticBezierCurve3(new T.Vector3(x,h-.01,z),new T.Vector3(x+dx*1.16,h+size*.49,z+dz*1.12),ctr)
    patch(new T.TubeGeometry(path,6,.0022,6),new T.Color(0x66503a))
    for(let j=0;j<10;j++){
      const dir=j*2.4+.18*rand()
      const length=size*(.235+.25*rand())
      const rise=rand()*.56+.16, fall=.54+rand()*.31
      const g=surfaceGrid(2,16,(u,v)=>{
        const width=(u-.5)*Math.sin(v*Math.PI)**.69*.342*length*(Math.round(v*16)%2?.658:1.03)
        return [ctr.x+v*length*Math.cos(dir)+width*Math.sin(dir),
          ctr.y+length*(v*rise-v*v*fall)-Math.abs(width)*.42,
          ctr.z+v*length*Math.sin(dir)-width*Math.cos(dir)]
      })
      patch(g,new T.Color(0x254d21).lerp(new T.Color(0x869439),rand()*.86))
    }
  }
  foliage.dispose()
  rock.dispose()
  const trees=new T.BufferGeometry()
  trees.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  trees.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  trees.setAttribute('color',new T.Float32BufferAttribute(tints,3))
  trees.setIndex(faces)
  mesh(group,trees,colorMat)
  group.traverse(o=>o.castShadow=false)
  return group
}

export function makeIslands(scene,detail) {
  const models=[terrain(7,true,detail),terrain(21,false,detail),terrain(38,true,detail),terrain(67,false,detail)]
  const islands=new Map()
  const spacing=823
  let lastX, lastZ
  function populate(cx,cz,sim) {
    const wanted=new Set()
    function put(id,x,z,r,type,threshold) {
      wanted.add(id)
      if(islands.has(id)) return
      const mesh=models[type].clone()
      mesh.position.set(x,0,z)
      mesh.scale.setScalar(r)
      scene.add(mesh)
      islands.set(id,{mesh,x,z,r,seed:[7,21,38,67][type],threshold,amount:0})
    }
    for(let j=cz-3;j<=cz+3;j++) for(let i=cx-3;i<=cx+3;i++) {
      const rng=randomStream(Math.imul(i,239941)^Math.imul(j,87547))
      if(i===0&&j===0) continue
      const x=(i+rng()*.5-.25)*spacing,z=(j+rng()*.5-.25)*spacing
      if(Math.hypot(x+212,z+578)<435 || Math.hypot(x+622,z+164)<385 || (i===-1 && j===-1)) continue
      put(i+','+j,x,z,54+rng()*146,Math.floor(rng()*4),rng()*.935)
    }
    if (Math.abs(cx)<5&&Math.abs(cz)<5) {
      // Due east is five o'clock off the yacht's initial 300° heading.
      put('palm-cay',104,0,40,1,.05)
      put('ridge',-259,-629,113,0,.12)
      put('cay',-117,-388,47,1,.36)
      put('islet',-679,-155,73,3,.17)
      put('cape',-1135,-196,99,2,.41)
    }
    for(const [key,isle] of islands) if(!wanted.has(key)) {
      // Retain the yacht's immediate surroundings during a long swim.
      if(Math.hypot(isle.x-sim.x,isle.z-sim.z)<isle.r+200) continue
      scene.remove(isle.mesh)
      islands.delete(key)
    }
  }
  function update(dt,env,sim,focus=sim) {
    const i=Math.round(focus.x/spacing),j=Math.round(focus.z/spacing)
    if(lastX!==i||lastZ!==j) {
      populate(i,j,sim)
      lastX=i
      lastZ=j
    }
    for(const island of islands.values()){
      const {x,z,r,mesh,threshold}=island
      const d=Math.hypot(x-focus.x,z-focus.z)
      const nearest=Math.min(d,Math.hypot(x-sim.x,z-sim.z))
      let f=env.islands>threshold?smooth(2250,1580,nearest):0
      if (island.amount<.01 && nearest<r+63) f=0
      island.amount=dt?approach(island.amount,f,dt,1.45):f
      mesh.visible=island.amount>.001 && d<Math.min(env.visibility*1.72,2250)+r
      mesh.children[1].visible=d<r*12+360
      mesh.position.y=-(1-island.amount)*r*.991
      island.emerged=mesh.position.y+r*mesh.userData.peak>0
    }
  }
  function keepOffshore(point,margin) {
    for(const {x,z,r,emerged,seed} of islands.values()) {
      if(!emerged) continue
      const dx=point.x-x,dz=point.z-z
      if(Math.abs(dx)>r*1.12+margin||Math.abs(dz)>r*1.12+margin) continue
      const a=Math.atan2(dz,dx), boundary=r*coastFactor(a,seed)+margin
      if(Math.hypot(dx,dz)<boundary){
        point.x=x+Math.cos(a)*boundary
        point.z=z+Math.sin(a)*boundary
      }
    }
  }
  function seabedAt(point) {
    let floor=-8.6
    for(const {x,z,r,mesh,seed} of islands.values()) {
      const dx=point.x-x,dz=point.z-z
      if (Math.abs(dx)>r*1.12+24 || Math.abs(dz)>r*1.12+24) continue
      const offshore=Math.hypot(dx,dz)/coastFactor(Math.atan2(dz,dx),seed)-r
      floor=Math.max(floor,mesh.position.y-offshore*offshoreSlope)
    }
    return floor
  }
  function obstacle(sim,distance) {
    for(const {x,z,r,emerged} of islands.values()) {
      if(!emerged) continue
      const dx=x-sim.x,dz=z-sim.z
      const d=Math.hypot(dx,dz)
      const angle=Math.atan2(dx,-dz)
      const diff=difference(angle,sim.heading)
      if(d<r+distance && Math.abs(diff)<1.35 && Math.abs(Math.sin(diff)*d)<r*1.13+37) {
        return {angle,side:diff>0?-1:1}
      }
    }
  }
  return {update,keepOffshore,obstacle,seabedAt}
}
