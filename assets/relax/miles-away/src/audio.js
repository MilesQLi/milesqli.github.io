import { randomStream, clamp } from './math.js'

export function makeAudio() {
  let ctx, output, water, wind, wake, rumble, filter, next=0, last=0
  const random=randomStream(136)
  function start() {
    if(ctx) {ctx.resume();return}
    ctx=new AudioContext()
    const noise=ctx.createBuffer(2,ctx.sampleRate*14,ctx.sampleRate)
    for(let channel=0;channel<2;channel++){
      const data=noise.getChannelData(channel)
      for(let i=0;i<data.length;i++) data[i]=random()*2-1
    }
    output=ctx.createGain()
    output.gain.value=0
    filter=ctx.createBiquadFilter()
    filter.type='lowpass'
    filter.frequency.value=13000
    filter.connect(output).connect(ctx.destination)
    function layer(type,hz,q) {
      const src=ctx.createBufferSource()
      src.buffer=noise
      src.loop=true
      const band=ctx.createBiquadFilter()
      band.type=type
      band.frequency.value=hz
      band.Q.value=q
      const gain=ctx.createGain()
      gain.gain.value=0
      src.connect(band).connect(gain).connect(filter)
      src.start(0,random()*12)
      return gain.gain
    }
    water=layer('bandpass',603,.53)
    wind=layer('lowpass',330,.67)
    wake=layer('bandpass',3080,.69)
    rumble=layer('lowpass',137,.89)
  }
  function drop(t) {
    const bubble=ctx.createOscillator(), env=ctx.createGain(), pan=ctx.createStereoPanner()
    const hz=260+random()*543
    bubble.frequency.setValueAtTime(hz,t)
    bubble.frequency.exponentialRampToValueAtTime(hz*1.792,t+.065)
    env.gain.setValueAtTime(.00001,t)
    env.gain.exponentialRampToValueAtTime(.008+random()*.012,t+.008)
    env.gain.exponentialRampToValueAtTime(.00001,t+.139)
    pan.pan.value=random()*2-1
    bubble.connect(env).connect(pan).connect(filter)
    bubble.start(t)
    bubble.stop(t+.15)
  }
  function update(env,sim,underwater) {
    if(!ctx||ctx.currentTime-last<.06)return
    const t=ctx.currentTime
    last=t
    const breeze=clamp(env.wind/15,0,2)
    const swell=clamp(env.height*.948,0,1.8)
    const rush=.57+.217*Math.sin(1.2*t)+.125*Math.cos(2.03*t)+.086*Math.sin(t*3.7)
    output.gain.setTargetAtTime(sim.muted||document.hidden?0:env.volume,t,.133)
    filter.frequency.setTargetAtTime(underwater?457:13200,t,.141)
    water.setTargetAtTime((.077+.31*rush)*swell,t,.28)
    wind.setTargetAtTime(breeze*(.137+.033*Math.sin(.87*t)),t,.45)
    wake.setTargetAtTime(sim.speed*.0068*(.74+rush),t,.11)
    rumble.setTargetAtTime(swell*(.3+.29*rush)+(underwater?.44:0),t,.26)
    if(t>next && !sim.muted && (swell>.12||underwater)){
      next=t+random()*3+.47
      for(let i=0;i<5;i++) drop(t+random()*.48)
    }
  }
  document.addEventListener('visibilitychange',()=>{
    if(!ctx)return
    if(document.hidden) ctx.suspend()
    else ctx.resume()
  })
  return {start,update}
}
