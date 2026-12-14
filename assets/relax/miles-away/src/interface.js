import { icon } from './icons.js'
import { defaults } from './simulation.js'
import { mod, DEG } from './math.js'

const byId=id=>document.getElementById(id)
const timeString=h=>String(Math.floor(h)%24).padStart(2,'0')+':'+String(Math.floor(h*60)%60).padStart(2,'0')
const percent=n=>Math.round(n*100)+'%'
const decimal=n=>Number(n.toFixed(2))
const cardinal=['N','NE','E','SE','S','SW','W','NW']
const title=name=>`<div class="title"><h2>${name}</h2><button aria-label="Close">${icon('close')}</button></div>`

function settings(weather,sim,setSound) {
  const {target,colors}=weather
  const panel=byId('panel')
  const groups={
    Sky:[
      ['time','Time of day',0,23.99,.01,timeString],
      ['cycle','Day–night cycle'],
      ['rate','Cycle speed',1,180,1,n=>n+'×'],
      null,
      ['clouds','Cloud cover'],
      ['visibility','Visibility',150,5200,10,n=>n>=1000?decimal(n/1000)+' km':n+' m'],
      ['haze','Haze'],
      ['fog','Fog'],
    ],
    Ocean:[
      ['wind','Wind speed',0,35,.5,n=>n+' kn'],
      ['direction','Wind from',0,359,1,n=>n+'° '+cardinal[Math.round(n/45)%8]],
      null,
      ['height','Wave height',0,3,.01,n=>n===0?'Calm':decimal(n)+' m'],
      ['chop','Wave intensity',0,1.8,.01,percent],
      ['transparency','Transparency'],
      ['color','Ocean color'],
    ],
    World:[
      ['islands','Island frequency'],
      ['wildlife','Wildlife frequency'],
      null,
      ['volume','Ambient volume'],
      ['quality','Graphics quality'],
    ],
  }
  panel.innerHTML=title('Environment')+
    `<div class="tabs">${Object.keys(groups).map(tab=>`<button>${tab}</button>`).join('')}</div>
    <div id="fields"></div><hr><button id="reset">${icon('reset')}Reset environment</button>`
  let selected='Sky'
  let refreshers=[]
  const fields=byId('fields')
  function refresh() {
    for(const f of refreshers) f()
  }
  function draw(name) {
    selected=name
    for (const button of panel.querySelectorAll('.tabs button')){
      button.classList.toggle('selected',button.textContent===name)
      button.setAttribute('aria-current',button.textContent===name?'true':'false')
      button.onclick=()=>draw(button.textContent)
    }
    fields.replaceChildren()
    refreshers=[]
    for(const field of groups[name]) {
      if(!field) { fields.append(document.createElement('hr')); continue }
      const [key,label,min=0,max=1,step=.01,format=percent]=field
      const div=document.createElement('div')
      fields.append(div)
      if(key==='cycle') {
        div.innerHTML=`<label class="row">${label}<input type="checkbox" role="switch" id="cycle"></label>`
        const input=byId(key)
        input.onchange=()=>{target.cycle=input.checked; refresh()}
        refreshers.push(()=>input.checked=target.cycle)
      } else if(key==='color'){
        div.innerHTML=`<label for="color">${label}</label>
          <div class="colors">${colors.map((c,i)=>`<button style="background:${c}" aria-label="${['Ocean','Lagoon','Turquoise','Slate','Indigo','Emerald'][i]}"></button>`).join('')}
          <input type="color" id="color" title="Custom color"></div>`
        const swatches=div.querySelectorAll('button')
        swatches.forEach((button,i)=>button.onclick=()=>{target.color=colors[i];refresh()})
        byId(key).oninput=e=>{target.color=e.target.value;refresh()}
        refreshers.push(()=>{
          byId(key).value=target.color
          swatches.forEach((b,i)=>b.classList.toggle('chosen',target.color===colors[i]))
        })
      } else if(key==='quality') {
        div.innerHTML=`<label class="row">${label}<select id="quality">${['Auto','High','Balanced','Low'].map(n=>`<option>${n}</option>`).join('')}</select></label>`
        byId(key).onchange=e=>target.quality=e.target.value
        refreshers.push(()=>byId(key).value=target.quality)
      } else {
        div.className='setting'
        div.innerHTML=`<label for="env-${key}">${label}<output></output></label><input type="range" min="${min}" max="${max}" step="${step}" id="env-${key}">`
        const input=div.querySelector('input')
        input.oninput=()=>{
          target[key]=input.valueAsNumber
          if(key==='time') target.cycle=false
          if(key==='volume') setSound(target.volume>0)
          refresh()
        }
        refreshers.push(()=>{
          const value=target[key]
          if(document.activeElement!==input || target.cycle && key==='time') input.value=value
          input.style.setProperty('--part',(value-min)*100/(max-min)+'%')
          const text=key==='volume'&&sim.muted?'Muted':format(value)
          div.querySelector('output').textContent=text
          input.setAttribute('aria-valuetext',text)
          if(key==='rate') input.disabled=!target.cycle
        })
      }
    }
    refresh()
  }
  byId('reset').onclick=()=>{Object.assign(target,defaults);draw(selected)}
  draw(selected)
  return refresh
}

export function makeUI(weather,voyage,view,audio){
  const {sim}=voyage, {target,env}=weather
  const hud=byId('hud'), panel=byId('panel'), views=byId('views'), help=byId('controls')
  const actions={settings:panel,camera:views,help}
  let noticeTimer
  function notice(text){
    const el=byId('status')
    clearTimeout(noticeTimer)
    el.textContent=text
    el.classList.add('show')
    noticeTimer=setTimeout(()=>el.classList.remove('show'),2450)
  }
  function toggle(id){
    if(document.activeElement.closest('#panel,#views,#controls')) document.activeElement.blur()
    const active=actions[id]?.hidden
    for(const [button,el] of Object.entries(actions)){
      el.hidden=!(active&&button===id)
      byId(button).setAttribute('aria-expanded',String(!el.hidden))
    }
    if(active) byId('status').classList.remove('show')
  }
  document.querySelectorAll('[data-icon]').forEach(e=>e.innerHTML=icon(e.dataset.icon))
  for(const id of Object.keys(actions)) byId(id).onclick=()=>toggle(id)
  document.addEventListener('pointerdown',e=>{
    if(!e.target.closest('aside,nav,#controls,#settings,#help')) toggle()
  })
  function setSound(enabled) {
    if(enabled) {
      audio.start()
      if(!target.volume) target.volume=defaults.volume
    }
    sim.muted=!enabled
    byId('mute').innerHTML=icon(enabled?'sound':'muted')
    byId('mute').ariaLabel=enabled?'Mute sound':'Enable sound'
    byId('mute').title=byId('mute').ariaLabel+' (M)'
  }
  byId('mute').onclick=()=>setSound(sim.muted)
  const refresh=settings(weather,sim,setSound)
  panel.querySelector('.title button').onclick=()=>toggle()
  const controls=[
    ['Speed up or slow down','W S'],['Steer left or right','A D'],['Walk or swim','W A S D'],['Look around','Drag'],['Zoom','Scroll'],
    ['Cycle camera','C'],['Walk or steer','1'],['Sit or stand','2'],
    ['Swim or return','3'],['Snorkel or surface','4'],
    null,['Autopilot','P'],['Drop or raise anchor','Space'],['Environment','E'],
    ['Sound','M'],['Full screen','F'],['Hide or show interface','I'],['Controls','H'],
  ]
  help.innerHTML=title('Controls')+controls.map(row=>row?
    `<div class="row"><span>${row[0]}</span><span>${row[1].split(' ').map(k=>`<kbd>${k}</kbd>`).join(' ')}</span></div>`:'<hr>').join('')
  help.querySelector('.title button').onclick=()=>toggle()
  byId('fullscreen').onclick=async()=>{
    try {
      if(document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {notice('Full screen is unavailable here')}
  }
  document.addEventListener('fullscreenchange',()=>{
    const on=!!document.fullscreenElement
    byId('fullscreen').innerHTML=icon(on?'shrink':'expand')
    byId('fullscreen').ariaLabel=on?'Exit full screen':'Full screen'
    byId('fullscreen').title=byId('fullscreen').ariaLabel+' (F)'
  })

  const modes=[
    ['sail','camera','Third person','C'],['deck','deck','Walk on deck','1'],
    ['seat','seat','Sit on deck','2'],['cinema','film','Cinematic','C'],
    ['swim','swim','Swim','3'],['mask','mask','Snorkel','4'],
  ]
  function selectMode(mode){
    toggle()
    byId('status').classList.remove('show')
    if(mode==='seat'){
      if(!sim.seated) view.sit()
    } else if(mode==='mask'||mode==='swim'){
      voyage.setAnchor(true)
      view.changeMode('swim')
      sim.dive=mode==='mask'
      notice(sim.dive?'Snorkeling  ·  4 to surface  ·  3 to board':'Anchored  ·  4 to snorkel  ·  3 to board')
    } else {
      view.changeMode(mode)
      if(mode==='deck') notice('W A S D to walk  ·  Drag to look around')
      if(mode==='cinema') notice('I to hide controls  ·  C to sail')
    }
  }
  for(const [id,pic,label,key] of modes){
    const button=document.createElement('button')
    button.innerHTML=`${icon(pic)}${label}<kbd>${key}</kbd>`
    button.onclick=()=>selectMode(id)
    button.dataset.mode=id
    views.append(button)
  }
  document.addEventListener('click',e=>{
    if(e.detail>0) e.target.closest('button')?.blur()
  })
  byId('anchor').onclick=()=>{
    if(sim.mode==='swim') view.changeMode('sail')
    voyage.setAnchor(!sim.anchor)
    notice(sim.anchor?'Anchor dropped':'Anchor raised')
  }
  byId('pilot').onclick=()=>{
    if(sim.mode==='swim') view.changeMode('sail')
    voyage.setPilot(!sim.pilot)
    notice(sim.pilot?'Autopilot on  ·  Steer to take over':'Autopilot off')
  }
  function hide(){
    toggle()
    sim.hidden=!sim.hidden
    hud.classList.toggle('hidden',sim.hidden)
    if(sim.hidden) document.activeElement.blur()
  }
  const keys={
    KeyP:()=>byId('pilot').click(), Space:()=>byId('anchor').click(),
    KeyM:()=>byId('mute').click(),KeyF:()=>byId('fullscreen').click(),
    KeyE:()=>toggle('settings'),KeyH:()=>toggle('help'),KeyI:hide,
    KeyC:()=>selectMode(({sail:'deck',deck:'cinema',cinema:'sail',swim:'sail'})[sim.mode]),
    Digit1:()=>selectMode(sim.mode==='deck'&&!sim.seated?'sail':'deck'),
    Digit2:()=>{toggle();byId('status').classList.remove('show');view.sit()},
    Digit3:()=>selectMode(sim.mode==='swim'?'sail':'swim'),
    Digit4:()=>selectMode(sim.dive?'swim':'mask'),
    Escape:()=>{if(sim.hidden)hide();else toggle()},
  }
  const arrows={ArrowUp:'KeyW',ArrowLeft:'KeyA',ArrowDown:'KeyS',ArrowRight:'KeyD'}
  window.addEventListener('keydown',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey) return
    if(e.target.matches('input, select') && e.code!=='Escape') return
    if(e.target.matches('button:focus-visible')&&e.code==='Space') return
    const code=arrows[e.code]??e.code
    if(['KeyW','KeyA','KeyS','KeyD'].includes(code)){
      if(sim.mode==='sail'||sim.mode==='cinema') byId('status').classList.remove('show')
      sim.keys.add(code)
      e.preventDefault()
    } else if(keys[code]){
      e.preventDefault()
      if(!e.repeat) {
        if(sim.hidden&&['KeyE','KeyH'].includes(code)) hide()
        keys[code]()
      }
    }
  })
  window.addEventListener('keyup',e=>sim.keys.delete(arrows[e.code]??e.code))
  window.addEventListener('blur',()=>sim.keys.clear())

  const ticks=[]
  for(let i=-10;i<=10;i++){
    const tick=document.createElement('div')
    byId('tape').append(tick)
    ticks.push(tick)
  }
  let previous='', prevAngle, clock='', previousMode='', updated=0
  function update(t) {
    if(sim.hidden || t-updated<.033 && updated) return
    updated=t
    const bearing=sim.heading/DEG
    const center=Math.round(bearing/5)
    if(prevAngle!==bearing){
      for(let i=0;i<ticks.length;i++){
        const tick=ticks[i], value=mod(center+i-10,72)
        tick.style.left=`calc(50% + ${(i-10+center-bearing/5)*17.5}px)`
        if(previous!==center){
          tick.className=value%3===0?'major':''
          tick.innerHTML=value%9===0?`<span>${cardinal[value/9]}</span>`:value%3===0?`<span>${value*5}</span>`:''
        }
      }
      previous=center
      prevAngle=bearing
      byId('bearing').textContent=String(Math.round(bearing)%360).padStart(3,'0')+'°'
    }
    const time=timeString(env.time)
    if(clock!==time) {
      clock=time
      byId('clock').querySelector('time').textContent=time
      byId('clock').firstElementChild.innerHTML=icon(env.time>=6&&env.time<18?'sun':'moon')
    }
    byId('knots').textContent=sim.speed.toFixed(1)
    byId('wind').textContent=String(Number(env.wind.toFixed(1)))
    byId('direction').style.transform=`rotate(${env.direction-bearing}deg)`
    byId('pilot').setAttribute('aria-pressed',sim.pilot)
    byId('anchor').setAttribute('aria-pressed',sim.anchor)
    const mode=sim.seated?'seat':sim.dive?'mask':sim.mode
    if(previousMode!==mode){
      previousMode=mode
      for(const b of views.children) b.setAttribute('aria-pressed',String(b.dataset.mode===mode))
      byId('mode').textContent=({sail:'Camera',cinema:'Cinematic',deck:'Deck',seat:'Seated',swim:'Swim',mask:'Snorkel'})[mode]
    }
    if(!panel.hidden) refresh()
  }
  return {update,notice}
}
