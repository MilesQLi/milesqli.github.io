import * as T from 'three'
import { makeEnvironment, makeSimulation } from './simulation.js'
import { setWaves, waveTable, clamp } from './math.js'
import { makeSky } from './sky.js'
import { makeOcean } from './ocean.js'
import { makeYacht } from './yacht.js'
import { makeIslands } from './islands.js'
import { makeCamera } from './camera.js'
import { makeUI } from './interface.js'
import { makeAudio } from './audio.js'
import { makeReef } from './reef.js'
import { makeWildlife } from './wildlife.js'
import { makeFinish } from './finish.js'

const canvas=document.querySelector('#sea')
const loading=document.querySelector('#loading')
function boot() {
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.autoUpdate=false
  const scene=new T.Scene()
  const weather=makeEnvironment()
  const voyage=makeSimulation()
  const {env}=weather, {sim}=voyage
  const waves=waveTable()
  const sky=makeSky(scene)
  const ocean=makeOcean(scene,sky,waves)
  const finish=makeFinish(renderer,ocean.detail)
  const boat=makeYacht(scene)
  const coast=makeIslands(scene,ocean.detail)
  const reef=makeReef(scene,ocean.detail)
  const wildlife=makeWildlife(scene)
  const view=makeCamera(canvas,sim,boat.yacht,waves,coast)
  const audio=makeAudio()
  const ui=makeUI(weather,voyage,view,audio)
  coast.update(0,env,sim)
  let last=0, t=0, waveTime=0, frames=0, elapsed=0, quality=1
  function animate(ms) {
    const delta=last?(ms-last)/1000:0
    const dt=clamp(delta,0,.08)
    last=ms
    t+=dt
    elapsed+=delta
    frames++
    if (elapsed>2.2) {
      if (env.quality==='Auto' && t>3) {
        const fps=frames/elapsed
        quality=clamp(quality+(fps<34?-.175:fps>56?.075:0),.05,1)
      }
      frames=elapsed=0
    }
    if (env.quality!=='Auto') quality=env.quality==='High'?1:env.quality==='Balanced'?.54:.1
    const width=canvas.clientWidth, height=canvas.clientHeight
    const scale=Math.min(devicePixelRatio,Math.sqrt(3100000/(width*height)))*(.6+.4*quality)
    const w=Math.round(width*scale), h=Math.round(height*scale)
    if(canvas.width!==w || canvas.height!==h) renderer.setSize(w,h,false)
    finish.resize(w,h)

    weather.update(dt)
    waveTime+=dt*(.62+.034*env.wind)
    const focus=sim.mode==='swim'?view.swimmer:sim
    setWaves(waves,env,waveTime,focus)
    coast.update(dt,env,sim,focus)
    voyage.update(dt,env,coast)
    boat.update(sim,env,waves,dt,t,sky.u.day.value)
    const underwater=view.update(dt)
    sky.update(env,t,dt,boat.yacht.position,underwater,quality)
    reef.update(t,env,sky.u.day.value,view.camera,underwater)
    wildlife.update(t,sim,env,waves,focus,sky.u.day.value,dt)
    audio.update(env,sim,underwater)
    ui.update(t)
    ocean.render(renderer,view.camera,env,sim,underwater,quality,finish.sceneColor,dt)
    finish.render(t,sky.u,view.camera,underwater)
    if(loading.isConnected && !loading.style.opacity) {
      loading.style.opacity='0'
      setTimeout(()=>loading.remove(),600)
    }
    requestAnimationFrame(animate)
  }
  document.addEventListener('visibilitychange',()=>{last=0})
  requestAnimationFrame(animate)
}

try { boot() } catch (error) {
  console.error(error)
  loading.querySelector('small').textContent='Use a browser with WebGL 2 and hardware acceleration enabled.'
}
