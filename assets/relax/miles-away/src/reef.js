import * as T from 'three'
import { randomStream, TAU } from './math.js'
import { ellipsoid, rod, batch, mesh, surfaceGrid } from './geometry.js'

const sandVertex=`
varying vec3 world;
void main(){
  world = (modelMatrix * vec4(position,1.)).xyz;
  world.y += .46*sin(world.x*.36 + cos(world.z*.25)) + .21*cos(world.z*.88);
  gl_Position = projectionMatrix * viewMatrix * vec4(world,1.);
}`
const sandFragment=`
uniform float t, day, turbidity;
uniform vec3 water;
uniform sampler2D noiseMap;
varying vec3 world;

vec2 hash(vec2 p){
  vec3 k=fract(vec3(p.xyx)*vec3(.397,.349,.387));
  k+=dot(k,k.yzx+23.71);
  return fract((k.xx+k.yz)*k.zy);
}
float caustic(vec2 p){
  vec2 cell=floor(p), local=fract(p);
  float a=4.,b=4.;
  for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++){
    vec2 c=vec2(float(i),float(j));
    vec2 seed=hash(cell+c);
    vec2 v=c+.5+.386*sin(6.283*seed+t*vec2(.72,1.291))-local;
    float d=dot(v,v);
    b=min(b,max(a,d));
    a=min(a,d);
  }
  return exp(-14.*(sqrt(b)-sqrt(a)));
}
void main(){
  vec2 p=world.xz;
  vec4 field=texture2D(noiseMap,p*.039);
  vec2 q=p+texture2D(noiseMap,p*.1+vec2(t*.006)).bb*.372;
  float shimmer=caustic(q*.855+t*.083)+.58*caustic(q*1.68-t*.107);
  float ridges=sin(28.*p.x+2.*sin(1.6*p.y)+field.b*5.);
  float grain=texture2D(noiseMap,p*.207).a;
  float d=length(world-cameraPosition);
  float glow=.74+.22*field.b+grain*.11+ridges*.042+shimmer*.59;
  vec3 sand=mix(vec3(.063,.243,.236),vec3(.427,.695,.572),field.b)*glow;
  vec3 color=mix(sand,water*.63,1.-exp(-pow(turbidity*d,2.)));
  gl_FragColor=vec4(color*(.056+.944*day),1.);
  #include <colorspace_fragment>
}`

function garden(seed) {
  const rand=randomStream(seed), group=new T.Group()
  const stone=new T.MeshStandardMaterial({color:0x395f56,roughness:1})
  const slates=[0xbc6a45,0xd79360,0xb56a5e,0x817699,0xcca385,0xbfb571].map(color=>new T.MeshStandardMaterial({color}))
  function branch(mat,x,y,z,size,angle) {
    const a=[x,y,z], b=[x+Math.cos(angle)*size*.52,y+size,z+Math.sin(angle)*size*.5]
    rod(group,mat,a,b,size*.145,size*.091,6)
    for (let i=0;i<3;i++) {
      const dir=angle+(i-1)*1.928, h=size*(.32+rand()*.52)
      const c=[b[0]+Math.cos(dir)*h*.691,b[1]+h,b[2]+Math.sin(dir)*h*.682]
      rod(group,mat,b,c,h*.12,h*.071,6)
    }
  }
  for(let j=0;j<15;j++){
    const a=rand()*TAU,d=rand()*2.9, x=Math.sin(a)*d,z=Math.cos(a)*d
    const s=.62+rand()*.85
    const rock=ellipsoid(group,stone,[x,0,z],[s,s*(1.2-d*.154),s*.835],15)
    const p=rock.geometry.attributes.position
    for(let i=0;i<p.count;i++){
      p.setY(i,p.getY(i)+.07*Math.sin(p.getX(i)*11+p.getZ(i)*19))
    }
    rock.geometry.computeVertexNormals()
    const mat=slates[Math.floor(rand()*slates.length)]
    const base=s*(1.14-d*.154)
    if(j%2) {
      for(let k=0;k<14;k++) branch(mat,x+rand()*.8-.4,base-.07,z+rand()*.8-.4,.22+rand()*.54,rand()*TAU)
    } else {
      for(let k=0;k<9;k++) {
        const r=.215+rand()*.472
        const shelf=ellipsoid(group,mat,[x+.86*rand()-.43,base-.13+rand()*.604,z+.86*rand()-.43],[r,.078,r*.76],13)
        shelf.rotation.set(rand()*.56,rand()*6,rand()*.41)
      }
    }
  }
  batch(group)
  group.traverse(m=>{m.castShadow=false;m.layers.enable(2)})
  return group
}

export function makeReef(scene,noise) {
  const u={noiseMap:{value:noise}, t:{value:0},day:{value:0},water:{value:new T.Color()},turbidity:{value:.04}}
  const sand=mesh(scene,surfaceGrid(120,120,(u,v)=>[(u-.5)*124,-9.5,(v-.5)*124]),
    new T.ShaderMaterial({uniforms:u,vertexShader:sandVertex,fragmentShader:sandFragment,side:T.DoubleSide}))
  sand.castShadow=false
  sand.layers.set(2)
  const reefs=[garden(91),garden(145)]
  const tiles=new Map()
  let tileX, tileZ
  function populate(cx,cz) {
    for(const [id,model] of tiles) {
      if(Math.abs(model.userData.x-cx)>1 || Math.abs(model.userData.z-cz)>1){
        scene.remove(model)
        tiles.delete(id)
      }
    }
    for(let a=cx-1;a<=cx+1;a++) for(let b=cz-1;b<=cz+1;b++) {
      const id=a+','+b
      if(tiles.has(id))continue
      const model=reefs[(a+b)&1].clone()
      model.position.set(22*a+7*Math.cos(a*7+b*43),-9.47,22*b+6*Math.sin(b*9+a*39+1.5))
      model.rotation.y=(a*174.65+b*32.546)
      model.userData={x:a,z:b}
      scene.add(model)
      tiles.set(id,model)
    }
    tileX=cx
    tileZ=cz
  }
  const random=randomStream(137)
  const coords=Float32Array.from({length:2600*3},()=>random()*46-23)
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(coords,3))
  const motes=new T.Points(geo,new T.PointsMaterial({color:0x9ad9df,size:.023,transparent:true,opacity:.35,depthWrite:false}))
  scene.add(motes)
  function update(t,env,day,camera,submarine) {
    u.day.value=day
    u.t.value=t
    u.turbidity.value=.043+(1-env.transparency)*.073
    u.water.value.set(env.color).multiplyScalar((.18+day*.69)/(.056+.944*day))
    const {x,z}=camera.position
    sand.position.set(Math.round(x),0,Math.round(z))
    const cx=Math.round(x/22),cz=Math.round(z/22)
    if(tileX!==cx || tileZ!==cz) populate(cx,cz)
    for(const model of tiles.values()) model.visible=submarine||env.transparency>.38
    motes.visible=submarine
    motes.position.set(x+Math.sin(t*.08),-6+Math.sin(.24*t),z+Math.cos(.091*t))
    motes.material.opacity=.036+.34*day
  }
  return {update}
}
