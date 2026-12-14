import * as T from 'three'
import { smooth, approach, clamp, surface } from './math.js'
import { beam, deckHeight } from './yacht.js'

export function makeCamera(canvas,sim,boat,waves,coast) {
  const camera = new T.PerspectiveCamera(42,1,.042,7200)
  const aim=new T.Vector3(), eye=new T.Vector3(), local=new T.Vector3()
  const up=new T.Vector3(0,1,0)
  const walker={x:-.86,z:-4.62}
  const swimmer={x:0,z:0,depth:0}
  let orbit=.854, elevation=.018, distance=36.5, yaw=-.30, tilt=-.065, floatY=0, walking=0
  let drag=null, lastMode='', cinema=0, underwater=false
  const third=()=>sim.mode==='sail'||sim.mode==='cinema'
  canvas.addEventListener('pointerdown',event=>{
    drag={x:event.clientX,y:event.clientY}
    canvas.setPointerCapture(event.pointerId)
    document.activeElement.blur()
  })
  canvas.addEventListener('lostpointercapture',()=>drag=null)
  canvas.addEventListener('pointermove',event=>{
    if(!drag) return
    const dx=event.clientX-drag.x,dy=event.clientY-drag.y
    drag.x=event.clientX
    drag.y=event.clientY
    if(third()) {
      orbit-=dx*.0057
      elevation=clamp(elevation+dy*.004,-.24,1.35)
    } else {
      yaw+=dx*.004
      tilt=clamp(tilt-dy*.004,-1.45,1.45)
    }
  })
  canvas.addEventListener('wheel',event=>{
    if(!third()) return
    event.preventDefault()
    distance=clamp(distance*Math.exp(event.deltaY*.001),12,95)
  },{passive:false})

  function changeMode(mode) {
    if(mode==='swim' && sim.mode!=='swim'){
      swimmer.x=sim.x-9*Math.sin(sim.heading)
      swimmer.z=sim.z+9*Math.cos(sim.heading)
      swimmer.depth=0
      yaw=sim.heading
      floatY=surface(waves,swimmer.x,swimmer.z)+.45
      tilt=.055
    }
    if(mode==='deck' && sim.mode!=='deck'){
      walker.x=.724
      walker.z=5.604
      yaw=.029
      tilt=-.16
    }
    if(mode==='cinema' && sim.mode!=='cinema') cinema=0
    sim.mode=mode
    sim.seated=false
    sim.dive=false
    sim.keys.clear()
  }
  function sit() {
    if(sim.seated) {
      sim.seated=false
      return
    }
    if(sim.mode!=='deck') changeMode('deck')
    sim.seated=true
    walker.x=-.048
    walker.z=-6.866
    yaw=-.694
    tilt=-.095
  }
  function move(dt) {
    const keys=sim.keys
    const f=Number(keys.has('KeyW'))-Number(keys.has('KeyS'))
    const r=Number(keys.has('KeyD'))-Number(keys.has('KeyA'))
    const walk=sim.mode==='deck'
    const speed=(walk?2.05:2.44)*dt/Math.max(1,Math.hypot(f,r))
    const dx=(f*Math.sin(yaw)+r*Math.cos(yaw))*speed
    const dz=(-f*Math.cos(yaw)+r*Math.sin(yaw))*speed
    if (f||r) sim.seated=false
    if(walk){
      walking+=Math.hypot(dx,dz)
      walker.z=clamp(walker.z+dz,-6.866,5.87)
      const width=Math.max(.069,beam(walker.z)-.17)
      walker.x=clamp(walker.x+dx,-width,width)
      const mz=walker.z+1.32
      if(Math.hypot(walker.x,mz)<.349) walker.x=(Math.sign(walker.x)||1)*Math.sqrt(.35**2-mz*mz)
      const roof=smooth(-4.46,-1.32,walker.z)*smooth(2.09,1.51,walker.z)*smooth(1.47,.91,Math.abs(walker.x))
      const bench=smooth(1.67,1.98,walker.z)*smooth(4.5,4.18,walker.z)*smooth(.67,1.19,Math.abs(walker.x))
      const y=deckHeight(walker.z)+(sim.seated?1.074:1.64+.73*roof+.43*bench+.026*Math.sin(walking*4))
      floatY=lastMode==='deck'?approach(floatY,y,dt,12):y
      eye.set(walker.x,floatY,walker.z).applyMatrix4(boat.matrixWorld)
      aim.set(Math.sin(yaw)*Math.cos(tilt),Math.sin(tilt),-Math.cos(yaw)*Math.cos(tilt))
      aim.applyQuaternion(boat.quaternion).add(eye)
      up.set(0,1,0).applyQuaternion(boat.quaternion)
    } else {
      swimmer.x+=dx
      swimmer.z+=dz
      coast.keepOffshore(swimmer,1.8)
      local.set(swimmer.x-sim.x,0,swimmer.z-sim.z).applyAxisAngle(up,sim.heading)
      if(Math.abs(local.z)<7.52 && Math.abs(local.x)<beam(local.z)+.52) {
        if(local.z>6.26) local.z=7.53
        else local.x=(Math.sign(local.x)||1)*(beam(local.z)+.53)
        local.applyAxisAngle(up,-sim.heading)
        swimmer.x=sim.x+local.x
        swimmer.z=sim.z+local.z
      }
      if (sim.dive && swimmer.depth===0) tilt=-.262
      swimmer.depth=approach(swimmer.depth,sim.dive?4.23:0,dt,2.9)
      const level=surface(waves,swimmer.x,swimmer.z)
      floatY=approach(floatY,level+.481-swimmer.depth,dt,12)
      floatY=Math.max(floatY,coast.seabedAt(swimmer)+.53)
      if(!sim.dive) floatY=Math.max(floatY,level+.127)
      underwater=floatY<level
      eye.set(swimmer.x,floatY,swimmer.z)
      aim.set(Math.sin(yaw)*Math.cos(tilt),Math.sin(tilt),-Math.cos(yaw)*Math.cos(tilt)).add(eye)
    }
  }
  function update(dt) {
    camera.aspect=canvas.clientWidth/canvas.clientHeight
    up.set(0,1,0)
    underwater=false
    camera.fov=third()?42:72
    if(third()) {
      const film=sim.mode==='cinema'
      if(film) cinema+=dt
      const angle=orbit-sim.heading+cinema*.064
      const height=elevation+(film?.26*Math.sin(cinema*.12):0)
      const radius=Math.max(distance+(film?5*Math.sin(cinema*.25):0),11)*Math.max(1,.78/camera.aspect)
      const lookY=8.014*clamp(radius/34,.4,1)+boat.position.y*.33
      const horizontal=radius*Math.cos(height)
      // The maximum of s + .14 * (s*s - .5) in the water shader is 1.07.
      const clearance=waves.reduce((h,w)=>h+1.07*w[2],.37)
      eye.set(sim.x+Math.sin(angle)*horizontal,Math.max(1.68,clearance,lookY+radius*Math.sin(height)),sim.z+Math.cos(angle)*horizontal)
      aim.set(sim.x,lookY,sim.z)
      coast.keepOffshore(eye,2.5)
    } else move(dt)
    camera.position.copy(eye)
    camera.up.copy(up)
    camera.lookAt(aim)
    camera.updateProjectionMatrix()
    lastMode=sim.mode
    return underwater
  }
  return { camera, changeMode, sit, update, swimmer }
}
