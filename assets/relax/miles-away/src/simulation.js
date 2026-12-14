import { DEG, TAU, approach, clamp, mix, mod, difference } from './math.js'

export const defaults = {
  time:17.7, cycle:true, rate:8, clouds:.13, wind:13, direction:112,
  height:1.39, chop:1.16, color:'#00678c', transparency:.74,
  visibility:2300, haze:.13, fog:0, islands:.1, wildlife:.73,
  volume:.45, quality:'Auto',
}
export function makeEnvironment() {
  const target={...defaults}, env={...defaults}
  const colors=['#00678c','#04718b','#008b91','#165e72','#174474','#12554f']
  let tint=parseInt(env.color.slice(1),16)
  const rgb=[tint>>16,tint>>8&255,tint&255]
  function update(dt){
    if (target.cycle) target.time=mod(target.time+dt*target.rate/3600,24)
    for (const key of Object.keys(target)) {
      if (key==='direction' || key==='time') {
        const period=key==='time'?24:360
        const delta=difference(target[key],env[key],period)
        env[key]=Math.abs(delta)<.0001?target[key]:mod(env[key]+delta*(1-Math.exp(-dt*(period===24?4.4:2.1))),period)
      } else if(typeof target[key]==='number'){
        const delta=target[key]-env[key]
        env[key]=Math.abs(delta)<.0001?target[key]:approach(env[key],target[key],dt,2.75)
      } else if(key!=='color') env[key]=target[key]
    }
    tint=parseInt(target.color.slice(1),16)
    for(let i=0;i<3;i++) rgb[i]=approach(rgb[i],tint>>(16-i*8)&255,dt,3.6)
    env.color='#'+rgb.map(n=>Math.round(n).toString(16).padStart(2,'0')).join('')
  }
  return {env,target,update,colors}
}

export function makeSimulation() {
  const sim={
    x:0,z:0,heading:300*DEG, speed:6.8, throttle:.835, turn:0,
    mode:'deck', anchor:false, pilot:false, seated:false, dive:false,
    distance:0, keys:new Set(), muted:true, hidden:false,
  }
  let course=0, leg=0, wander=0
  function setPilot(on){
    sim.pilot=on
    if(on) {
      sim.anchor=false
      course=sim.heading
      leg=0
      sim.throttle=Math.max(.68,sim.throttle)
    }
  }
  function setAnchor(on){
    sim.anchor=on
    if(on) {
      sim.pilot=false
      sim.speed=0
      sim.turn=0
    }
  }
  function update(dt,env,coast) {
    const key=sim.keys
    const manual=sim.mode==='sail'||sim.mode==='cinema'
    let steer=manual?(Number(key.has('KeyD'))-Number(key.has('KeyA'))):0
    const throttle=manual?(Number(key.has('KeyW'))-Number(key.has('KeyS'))):0
    if(steer||throttle){
      setPilot(false)
      setAnchor(false)
      sim.throttle=clamp(sim.throttle+throttle*dt*.39)
    }
    if (sim.anchor) return
    if(sim.pilot) {
      leg+=dt
      if(leg>32) {
        leg=0
        course=sim.heading+(Math.random()-.5)*1.06
      }
      wander+=dt
      let desired=course+.17*Math.sin(wander*.196)
      const ahead=coast.obstacle(sim,96)
      if(ahead) {
        desired=ahead.angle+ahead.side*1.25
        course=desired
        leg=0
      }
      steer=clamp(difference(desired,sim.heading)*1.66,-1,1)
    }
    sim.turn=approach(sim.turn,steer*.438,dt,3.612)
    sim.heading=mod(sim.heading+sim.turn*dt,TAU)
    const reach=.86-.226*Math.cos(env.direction*DEG-sim.heading)
    const speed=sim.throttle*9.66*(1-Math.exp(-env.wind/8.46))*reach
    sim.speed=approach(sim.speed,speed,dt,.57)
    const d=sim.speed*dt*.514444
    sim.x+=Math.sin(sim.heading)*d
    sim.z-=Math.cos(sim.heading)*d
    sim.distance+=d
    coast.keepOffshore(sim,9)
  }
  return {sim,setAnchor,setPilot,update}
}
