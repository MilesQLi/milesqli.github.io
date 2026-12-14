import * as T from 'three'

const vertexShader=`
varying vec2 coord;
void main(){
  coord=uv;
  gl_Position=vec4(position.xy,0.,1.);
}`

const extract=`
uniform sampler2D picture;
uniform vec2 pixel;
varying vec2 coord;
void main(){
  vec3 sum=vec3(0.);
  for (int i=-1;i<=1;i++) for(int j=-1;j<=1;j++){
    vec3 c=texture2D(picture,coord+vec2(float(i),float(j))*pixel*1.76).rgb;
    float light=dot(c,vec3(.23,.7,.07));
    sum+=min(c,vec3(4.))*smoothstep(.68,1.42,light);
  }
  gl_FragColor=vec4(sum/9.,1.);
}`
const diffuse=`
uniform sampler2D source;
uniform vec2 offset;
varying vec2 coord;
void main(){
  vec3 sum=texture2D(source,coord).rgb*.2;
  for (int i=1;i<7;i++){
    vec2 delta=offset*float(i);
    sum+=(texture2D(source,coord+delta).rgb+texture2D(source,coord-delta).rgb)
          *.16*exp(-float(i*i)*.091);
  }
  gl_FragColor=vec4(sum,1.);
}`
const finish=`
uniform sampler2D picture, glow, detail;
uniform float underwater, t, day;
uniform vec3 light;
uniform vec2 pixel;
varying vec2 coord;

float streak(float k,float a){
  vec2 uv=vec2(k*.12+t*.006, a+t*.015);
  return pow(texture2D(detail,uv).b,2.);
}
void main(){
  vec2 uv=coord;
  vec3 base=texture2D(picture,uv).rgb;
  vec3 bloom=texture2D(glow,uv).rgb;
  vec3 color=base+bloom*.154;
  vec2 p=(uv-.5)*vec2(pixel.y/pixel.x,1.);
  float rim=dot(uv-.5,uv-.5);
  if(underwater>.0){
    float ray=(uv.x-.57)/max(.15,1.51-uv.y);
    float caustic=streak(ray*4.,.205)*.66+streak(ray*8.3,.617)*.34;
    color+=day*vec3(.031,.142,.127)*pow(uv.y,1.43)*(.15+caustic*1.6);
    color*=mix(vec3(.62,.85,1.),vec3(1.),uv.y);
    color+=vec3(.0,.006,.015)*day;
  } else {
    float flare=exp(-length(p-light.xy)*4.73)*max(0.,light.z);
    color+=vec3(.115,.062,.023)*flare;
  }
  // Gentle shoulder on sunlit fabric and water. Preserve detail below white.
  vec3 bright=max(color-.72,vec3(.0));
  color=min(color,vec3(.72))+.31*(1.-exp(-bright/.31));
  color*=1.04-rim*.49;
  float luma=dot(color,vec3(.2126,.7152,.0722));
  color=mix(vec3(luma),color,1.092);
  color=pow(max(color,vec3(.00012)),vec3(1.046,1.013,1.024));
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
  gl_FragColor.rgb+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))-.5)/255.;
}`

export function makeFinish(renderer,detail) {
  const hdr=renderer.extensions.has('EXT_color_buffer_float')
  const options={type:hdr?T.HalfFloatType:T.UnsignedByteType}
  const sceneColor=new T.WebGLRenderTarget(1,1,{...options,samples:Math.min(4,renderer.capabilities.maxSamples)})
  const glare=new T.WebGLRenderTarget(1,1,{...options,depthBuffer:false})
  const scratch=new T.WebGLRenderTarget(1,1,{...options,depthBuffer:false})
  const uniforms={
    picture:{value:sceneColor.texture},glow:{value:glare.texture},source:{value:null},
    detail:{value:detail},offset:{value:new T.Vector2()},pixel:{value:new T.Vector2()},
    underwater:{value:0},light:{value:new T.Vector3()},t:{value:0},day:{value:0},
  }
  const view=new T.OrthographicCamera(-1,1,1,-1,0,1)
  const screen=new T.Mesh(new T.PlaneGeometry(2,2))
  screen.frustumCulled=false
  const passes=[extract,diffuse,finish].map(fragmentShader=>new T.ShaderMaterial({
    vertexShader,fragmentShader,uniforms,depthTest:false,depthWrite:false,
  }))
  function resize(width,height) {
    sceneColor.setSize(width,height)
    const w=Math.ceil(width/5),h=Math.ceil(height/5)
    glare.setSize(w,h)
    scratch.setSize(w,h)
    uniforms.pixel.value.set(1/width,1/height)
  }
  function draw(material,target) {
    screen.material=material
    renderer.setRenderTarget(target)
    renderer.render(screen,view)
  }
  function render(t,sky,camera,underwater) {
    const sun=sky.sun.value
    const pos=uniforms.light.value.copy(sun).transformDirection(camera.matrixWorldInverse)
    const intensity=pos.z<0?sky.day.value*(1-sky.fog.value)*(1-sky.coverage.value):0
    const z=Math.max(.01,-pos.z)
    pos.set(.5*camera.projectionMatrix.elements[5]*pos.x/z,.5*camera.projectionMatrix.elements[5]*pos.y/z,intensity)
    uniforms.t.value=t
    uniforms.day.value=sky.day.value
    uniforms.underwater.value=Number(underwater)
    draw(passes[0],glare)
    uniforms.source.value=glare.texture
    uniforms.offset.value.set(1/glare.width,0)
    draw(passes[1],scratch)
    uniforms.source.value=scratch.texture
    uniforms.offset.value.set(0,1/glare.height)
    draw(passes[1],glare)
    draw(passes[2],null)
  }
  return {resize,render,sceneColor}
}
