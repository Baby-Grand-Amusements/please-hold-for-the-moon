const $ = (q) => document.querySelector(q),
  id = (n) => document.getElementById(n)
const icons = [
  'M4 39Q15 27 26 39T48 39T70 39T92 39M4 52Q15 40 26 52T48 52T70 52T92 52M6 65Q16 53 27 65T49 65T71 65T92 65M22 32A23 23 0 0 1 68 31M28 27L38 19M36 29L48 17M46 30L55 22M60 6L64 0M74 15L83 9M16 13L8 8',
  'M45 15Q29 -1 20 14Q6 16 11 30Q-1 46 21 48Q36 58 48 42Q59 55 76 46Q94 42 84 26Q92 9 69 11Q58 1 45 15ZM43 47L39 68L56 68L52 44M36 33L47 44L63 26M47 43V21M21 68H77M19 34a4 4 0 1 1 8 0a4 4 0 1 1-8 0M65 19a4 4 0 1 1 8 0a4 4 0 1 1-8 0M27 20l2 -3M75 35l1 2',
  'M24 55V19Q24 8 48 8T72 19V55ZM29 18H67V34H29ZM48 18V33M37 54L17 70M59 54L79 70M27 63H69M31 44a5 5 0 1 0 10 0a5 5 0 1 0-10 0M55 44a5 5 0 1 0 10 0a5 5 0 1 0-10 0M40 6V2H56V6M17 36H11M79 36H85',
  'M6 43L48 5L90 43M14 42L48 12L82 42V65H14ZM62 17V8H73V27M31 64V39H64V64M47 39V64M32 42L62 62M32 62L62 42M44 27A4 4 0 1 0 52 27A4 4 0 1 0 44 27',
  'M62 4A33 33 0 1 0 78 57Q37 57 62 4ZM72 10L75 22L86 25L75 28L72 41L69 28L59 25L69 22ZM30 22L38 14M25 36L36 26M27 47L38 37M32 55L41 47M40 61L47 55',
  'M12 57L16 31L39 18L56 30L80 14L89 46L64 64L35 68ZM16 31L35 41L56 30M35 41V68M56 30L63 64M68 26L73 21M69 36L78 28M70 45L81 36M21 9L25 4M34 12L38 7',
  'M49 14C29 -4 8 11 20 32C27 45 23 65 35 67C42 65 39 41 48 41C58 41 54 65 62 67C73 65 70 47 78 29C85 11 67 -3 49 14ZM27 19Q32 12 45 20M27 25L30 32M66 53L68 42',
  'M15 30A31 31 0 1 1 19 52M6 18L14 33L29 22M46 14V36L30 46M49 60V56M68 36H73M82 13L86 7M78 8L84 15',
  'M6 32Q46 68 90 32M15 40L6 48M24 46L18 57M36 51L33 64M47 52V66M58 51L62 64M70 46L77 57M81 40L89 48M23 19L28 16L23 13M47 2V19M65 21L74 12',
  'M3 36Q48 -12 93 36Q48 84 3 36ZM28 36A20 20 0 1 1 68 36A20 20 0 1 1 28 36M39 36A9 9 0 1 1 57 36A9 9 0 1 1 39 36M17 17L12 10M31 11L28 3M48 9V1M65 11L68 3M79 17L85 10',
  'M46 20C31 19 38 30 23 42C3 66 84 80 74 46C59 29 62 20 46 20ZM49 21L44 4M47 16Q52 0 72 6Q63 21 47 16M29 47L28 54M34 52L34 58',
  'M7 17H89V29C78 29 78 45 89 45V57H7V45C18 45 18 29 7 29ZM24 23V51M74 23V51M31 28H66M31 46H66M42 37H55',
]
const icon = (i) =>
  '<svg viewBox="0 0 96 72" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="' +
  icons[i] +
  '"/></svg>'
const labels = [
  'Sea',
  'Orchard',
  'Station',
  'Attic',
  'Moon',
  'Salt',
  'Teeth',
  'Yesterday',
  'Sleep',
  'Eye',
]
const tokens = ['pear', 'tooth', 'ticket'],
  places = [1, 6, 2]
const wrong = [
  'A wet sleeve picks up. Something in the cuff is still rowing.',
  'The trees are arguing about which of them planted you.',
  'The porter says your suitcase went on ahead. It had a lovely time.',
  'Upstairs, your furniture goes very still.',
  'The moon politely asks you to hold. You hear a fork on china.',
  'A little white hill is crying itself back into the sea.',
  'Thirty-two tiny voices ask to speak to the tongue.',
  'You hear yourself deciding whether to take this job.',
  'Someone is dreaming of a telephone. It takes them a while to find it.',
  'An eyelid closes over the entire town.',
]
const answers = [
  [
    'The lodger',
    'My landlady says I hum in my sleep. Could you put me through to the sea? I want to hear how the others do it.',
    [0],
    'Use the Sea socket, then ring the line.',
    'For a moment, every bathtub in town sings the same low note.',
  ],
  [
    'Mrs. Pippin',
    'The pears are ripe. Start where they grow, then send the harvest up to the room just under my roof.',
    [1, 3],
    'Orchard first. Attic second.',
    'Something rolls across the ceiling. It stops directly above your chair.',
  ],
  [
    'The last conductor',
    'The tide is my last stop. Before that I need the place where passengers wait for trains.',
    [2, 0],
    'Set the stops in travel order. Station, then Sea.',
    'A train goes quietly under the water. The passengers all wave.',
  ],
  [
    'Miss Vellum',
    'I found these little white piano keys in a mouth. Flip the switch on the left. Where should I put them back?',
    [6],
    'Flip to the unlisted lines. Look for Teeth.',
    'Thirty-two little lamps come on in the gums of the city.',
  ],
  [
    'No. 6, Bell Street',
    'My tenants have started dreaming of me. I want to get into their dreams through the attic. Upstairs first, then the place behind closed eyelids.',
    [3, 8],
    'Use Attic on Public, then flip to Unlisted for Sleep.',
    'The house turns over in bed. All its windows are on the other side now.',
  ],
  [
    'Lady Catherine',
    'Management wants the moon pickled. Get the moon, add the stuff that makes seawater salty, then put it where the pears went.',
    [4, 5, 3],
    'Moon, Salt, Attic. The lever keeps your previous plugs in place.',
    '“Excellent. Label the jar STAFF ONLY. I’ve seen what Shwimp does with a spoon.”',
  ],
  [
    'Relief operator',
    '',
    [],
    '',
    'The woman at the other end moves her chair. You feel the floorboards give under yours.',
  ],
  [
    'The subscriber',
    '',
    [],
    '',
    'The moon opens its mouth. Inside is a room exactly like this one. The operator has just vacated your chair.',
  ],
  [
    'Your own extension',
    'I’m the one standing up. Please let one of us go. Send me out to sea, put me back to sleep, or give me to the moon.',
    [0],
    'Sea, Sleep and Moon each lead somewhere different. There may be another way.',
    '',
  ],
]
const ends = [
  [
    'A little low tide',
    'The operator walks out of the receiver in a very small diving suit. You help her over the lip of your teacup.',
    'Every morning after that, the sea leaves one dry footprint on your kitchen floor.',
  ],
  [
    'The position is filled',
    'You take off your headset. Your hands keep answering calls. You put the hands in the drawer and take the early train home.',
    'The moon sends a postcard in your handwriting. It says, “Enjoy your day off.”',
  ],
  [
    'Eight more minutes',
    'You wake up in bed with the switchboard beside you. Your pillow is still warm from somebody else’s ear.',
    'You have time for one more dream. In it, a whale is having trouble with the rent.',
  ],
  [
    'A local call',
    'You reach past the switchboard. The moon is only a brass button on the other operator’s coat. You push it through the buttonhole.',
    'For the first time, you’re both on the same side of the glass. Neither of you goes back to work.',
  ],
]
// A call from inside the switchboard. The desk becomes the caller.
let invading = false,
  eyes = [],
  openEyes = []
function disturbance() {
  weather(-1)
  invading = true
  connected = false
  route = []
  side = 0
  eyes = [
    [1, 4, 2],
    [2, 0, 3],
    [4, 1, 0],
  ][token]
  openEyes = [...eyes]
  id('desk').classList.add('intrusion')
  id('desk').classList.remove('below')
  id('who').textContent = 'From inside the desk'
  id('counter').textContent = 'Outgoing  /  ???'
  id('time').textContent = '02:02 am'
  id('portrait').style.backgroundPosition = '100% 100%'
  id('line').textContent =
    'The desk is warm. Something underneath the brass is looking for a way out. Close the three eyes in the reverse order they opened.'
  id('flip').disabled = true
  id('flip').setAttribute('aria-pressed', 'false')
  id('toggleLabel').textContent = 'Offline'
  id('leads').replaceChildren()
  id('hint').textContent = 'Hint ✧'
  id('plate').textContent = 'Off hook'
  id('ring').disabled = id('undo').disabled = true
  id('ring').textContent = 'Busy'
  for (let k = 0; k < 5; k++) {
    const b = id('port' + k)
    b.disabled = !eyes.includes(k)
    b.className = 'port'
    b.setAttribute('aria-pressed', 'false')
    b.innerHTML = icon(k) + '<b>' + labels[k] + '</b><span class="jack"></span>'
    if (eyes.includes(k)) {
      const n = eyes.indexOf(k)
      b.lastChild.innerHTML =
        '<span class="watch" style="animation-delay:' + (0.3 + n * 0.52) + 's"><i></i></span>'
      tone(127, 0.13, 0.66, 0.32 + n * 0.52, 63)
    }
  }
  tone(75, 0.12, 2.75, 0, 50)
  eyeStatus()
}
function eyeStatus() {
  id('instructions').textContent = 'Close the eyes from last to first.'
  id('route').innerHTML =
    '<i>Opened  ·  </i>' +
    eyes.map((x) => (openEyes.includes(x) ? labels[x] : '<s>' + labels[x] + '</s>')).join(' → ')
}
function shut(k) {
  if (!openEyes.includes(k)) return
  if (k !== openEyes.at(-1)) {
    tone(65, 0.16, 0.6)
    id('instructions').textContent = 'That one refuses. Start with ' + labels[openEyes.at(-1)] + '.'
    return
  }
  openEyes.pop()
  click()
  tone(325, 0.1, 0.65, 0.04, 52)
  const b = id('port' + k)
  b.disabled = true
  b.querySelector('.watch').remove()
  eyeStatus()
  if (!openEyes.length) {
    invading = false
    id('desk').classList.remove('intrusion')
    idx++
    call()
  }
}
function eyeHint() {
  dialog(
    'Outgoing call',
    'Lid service',
    '<p>Tap the open eyes from right to left <i>in the list at the bottom</i>. The line will disconnect.</p><p>' +
      routeText(openEyes.slice().reverse()) +
      '</p>'
  )
}
id('desk').addEventListener('pointermove', (e) => {
  if (!invading) return
  for (const el of document.querySelectorAll('.watch i')) {
    const r = el.parentNode.getBoundingClientRect(),
      dx = e.clientX - r.left - r.width / 2,
      dy = e.clientY - r.top - r.height / 2
    const f = Math.max(30, Math.hypot(dx, dy))
    el.style.transform = 'translate(' + (dx / f) * 33 + '%,' + (dy / f) * 26 + '%)'
  }
})

const $store = 'night-exchange-1'
let save = { music: 34, fx: 45, ends: [], night: 0 }
try {
  Object.assign(save, JSON.parse(localStorage.getItem($store)))
} catch {}
function keep() {
  try {
    localStorage.setItem($store, JSON.stringify(save))
  } catch {}
}
let ctx, bed, noise
function wake() {
  try {
    if (!ctx) {
      ctx = new AudioContext()
      bed = ctx.createGain()
      bed.connect(ctx.destination)
      noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate)
      const samples = noise.getChannelData(0)
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
      const source = ctx.createBufferSource(),
        lp = ctx.createBiquadFilter()
      source.buffer = noise
      source.loop = true
      lp.frequency.value = 1200
      const vol = ctx.createGain()
      vol.gain.value = 0.04
      source.connect(lp).connect(vol).connect(bed)
      source.start()
    }
    ctx.resume().catch(() => {})
    bed.gain.value = save.fx / 100
  } catch {}
  id('tune').volume = save.music / 100
  if (save.music && !document.hidden)
    id('tune')
      .play()
      .catch(() => {})
  else id('tune').pause()
}
function tone(freq, vol = 0.1, dur = 0.15, wait = 0, to = freq) {
  if (!ctx || !bed) return
  const s = ctx.currentTime + wait,
    o = freq ? ctx.createOscillator() : ctx.createBufferSource(),
    g = ctx.createGain()
  if (freq) {
    o.frequency.setValueAtTime(freq, s)
    o.frequency.exponentialRampToValueAtTime(to, s + dur)
  } else o.buffer = noise
  g.gain.setValueAtTime(0.0001, s)
  g.gain.exponentialRampToValueAtTime(vol, s + 0.008)
  g.gain.exponentialRampToValueAtTime(0.0001, s + dur)
  o.connect(g).connect(bed)
  o.start(s)
  o.stop(s + dur)
}
function click() {
  tone(0, 0.085, 0.05)
  tone(440, 0.16, 0.08, 0.005, 76)
  tone(124, 0.08, 0.1, 0.074)
}
function chime() {
  for (const offset of [0, 0.17]) {
    tone(1074, 0.06, 0.62, offset)
    tone(1500, 0.032, 0.42, offset)
    tone(552, 0.08, 0.38, offset)
  }
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    id('tune').pause()
    ctx?.suspend().catch(() => {})
  } else if (ctx) wake()
})
let view = 'title',
  idx = 0,
  route = [],
  side = 0,
  connected = false,
  misses = [],
  token = 0,
  lastFocus,
  drag = null,
  moonTaps = 0
const mod = id('veil'),
  paper = id('paper'),
  board = id('board')
const num = (n) => String(n).padStart(2, '0')
const routeText = (a) => a.map((i) => labels[i]).join('  →  ')
function show(name) {
  view = name
  for (const s of ['title', 'desk', 'ending']) id(s).hidden = s !== name
  id('scene').style.filter = name === 'ending' ? 'sepia(.45)' : 'none'
}
function dialog(kicker, title, content, back = 'Back to work', fn = closeDialog) {
  releaseMoon()
  if (mod.hidden) lastFocus = document.activeElement
  mod.hidden = false
  for (const k of [view, 'settings']) id(k).inert = true
  paper.innerHTML =
    '<div class="type">' +
    kicker +
    '</div><h2 id="heading">' +
    title +
    '</h2>' +
    content +
    (back ? '<button id="back" class="dark">' + back + '</button>' : '')
  if (back)
    id('back').onclick = () => {
      click()
      fn()
    }
  paper.querySelector('button,input')?.focus({ preventScroll: true })
}
function closeDialog() {
  mod.hidden = true
  for (const k of ['title', 'ending', 'desk', 'settings']) id(k).inert = false
  lastFocus?.focus({ preventScroll: true })
}
function title() {
  invading = false
  id('desk').classList.remove('intrusion')
  closeDialog()
  show('title')
  id('collect').textContent = save.ends.length ? '✦   ' + save.ends.length + ' of 4 endings   ✦' : ''
  id('begin').textContent = save.ends.length ? 'Another shift  →' : 'Begin shift  →'
}
function start() {
  wake()
  click()
  dialog(
    'Municipal telephone service',
    'The night shift',
    '<p>Nine sleepers need their calls connected before morning. There’s no clock to beat. The clock here is decorative.</p><p>Read each request. Tap the sockets in order, then press <b>Ring</b>. If a stranger answers, try again.</p><p><i>One last formality. Which of these was in your mouth when you woke up?</i></p><div class="tokens">' +
      tokens.map((t, i) => '<button class="token">' + icon([10, 6, 11][i]) + t + '</button>').join('') +
      '</div>',
    null
  )
  paper.querySelectorAll('.token').forEach(
    (el, i) =>
      (el.onclick = () => {
        const previous = save.lastToken
        token = i
        save.lastToken = i
        misses = []
        idx = 0
        moonTaps = 0
        resetHaunt()
        save.night++
        keep()
        answers[0][1] = tokens[previous]
          ? 'Back again? I found a ' +
            tokens[previous] +
            ' in my blowhole after your last shift. Please connect me to the sea.'
          : 'My landlady says I hum in my sleep. Could you put me through to the sea? I want to hear how the others do it.'
        closeDialog()
        show('desk')
        call()
      })
  )
}
id('begin').onclick = start
function call() {
  connected = false
  route = []
  side = 0
  if (idx === 6) {
    const obj = tokens[token]
    answers[6][1] =
      'I can see your desk. Brass sockets. A ' +
      obj +
      ' with bite marks. Call the place your ' +
      obj +
      ' belongs, then call the day before today.'
    answers[6][2] = [places[token], 7]
    answers[6][3] = labels[places[token]] + ' first, then Yesterday on the unlisted side.'
  }
  if (idx === 7) {
    const memory = misses.length
      ? 'Your first wrong number was ' + labels[misses[0]] + '. Someone is still there.'
      : 'You haven’t misdialed once. How disappointing.'
    answers[7][1] =
      memory + ' Give me the conductor’s two stops in reverse. Then the thing you see me with.'
    answers[7][2] = [0, 2, 9]
    answers[7][3] =
      'Check the call log for the conductor. Reverse his stops to Sea, Station, then flip to Eye.'
  }
  id('counter').textContent = 'Call  ' + num(idx + 1) + ' / 09'
  id('time').textContent = [
    '11:58 pm',
    '12:09 am',
    '12:40 am',
    '01:72 am',
    '02:02 am',
    '02:02 am',
    'Yesterday',
    '03:61 am',
    'Your turn',
  ][idx]
  id('sky').style.backgroundSize = 71 + Math.max(0, idx - 5) * 6 + '% auto'
  id('sky').style.filter = 'hue-rotate(' + -idx * 3 + 'deg) saturate(' + (1 - idx * 0.045) + ')'
  id('portrait').style.backgroundPosition = (idx % 3) * 50 + '% ' + Math.floor(idx / 3) * 50 + '%'
  id('who').textContent = answers[idx][0]
  id('line').textContent = '“' + answers[idx][1] + '”'
  id('flip').disabled = idx < 3
  weather(idx === 8 ? -1 : idx - 1)
  update()
  chime()
}
function update() {
  const need = answers[idx][2].length
  board.parentElement.classList.toggle('below', side === 1)
  id('flip').setAttribute('aria-pressed', !!side)
  id('toggleLabel').innerHTML = idx < 3 ? 'Public' : side ? 'Unlisted<br>↥ Flip' : 'Public<br>↧ Flip'
  id('flip').setAttribute('aria-label', side ? 'Switch to Public' : 'Switch to Unlisted')
  id('plate').textContent = connected ? 'Connected' : side ? 'Unlisted' : 'Public lines'
  id('instructions').textContent = connected
    ? 'The line falls quiet.'
    : route.length === need
    ? 'Press Ring to put the call through.'
    : idx === 0
    ? 'Tap the Sea socket below.'
    : idx === 3 && !side
    ? 'Flip the lever to find unlisted lines.'
    : need === 1
    ? 'Choose one destination.'
    : 'Choose ' + need + ' stops in order.  ·  ' + route.length + ' of ' + need
  id('undo').disabled = connected || !route.length
  id('ring').disabled = !connected && route.length !== need
  id('ring').textContent = connected ? 'Next call →' : 'Ring'
  id('route').innerHTML = route.length
    ? routeText(route)
    : '<i>' + (need === 1 ? 'One open line' : need + ' open lines') + '</i>'
  id('hint').textContent = connected ? 'Log ✧' : 'Hint ✧'
  for (let k = 0; k < 5; k++) {
    const i = k + side * 5,
      el = id('port' + k)
    el.removeAttribute('aria-label')
    el.disabled = connected
    el.setAttribute('aria-pressed', route.includes(i))
    el.className = 'port' + (route.includes(i) ? ' chosen' : '')
    el.innerHTML = icon(i) + '<b>' + labels[i] + '</b><span class="jack"></span>'
  }
  markPorts()
  drawWires()
}
function add(k) {
  if (crossing) return inspectPassenger(k)
  if (invading) return shut(k)
  if (connected) return
  const i = k + 5 * side
  if (route.length === answers[idx][2].length) route.pop()
  route.push(i)
  click()
  update()
}
function undo() {
  if (!connected && route.length) {
    route.pop()
    click()
    update()
  }
}
function flip() {
  if (!crossing && !invading && idx >= 3 && !connected) {
    side = 1 - side
    click()
    tone(77, 0.14, 0.45)
    update()
  }
}
function ring() {
  if (invading || crossing) return
  if (connected && idx === 2) return train()
  if (connected && idx === 5) return disturbance()
  if (connected) {
    idx++
    call()
    return
  }
  const wanted = answers[idx][2]
  if (route.length !== wanted.length) return
  click()
  if (idx === 8 && [0, 4, 8].includes(route[0])) return ending([0, 4, 8].indexOf(route[0]))
  const bad = idx === 8 ? 0 : wanted.findIndex((n, k) => n !== route[k])
  if (bad !== -1) {
    const i = route[bad]
    misses.push(i)
    missed(i)
    tone(184, 0.092, 0.8, 0.08, 112)
    const rank = ['first', 'second', 'third'][bad]
    dialog(
      'Crossed line  /  ' + labels[i],
      'Wrong number',
      '<p>' +
        wrong[i] +
        '</p><p><i>' +
        (bad === 0
          ? 'Try a different first socket.'
          : 'The ' + rank + ' stop is off. The earlier plugs can stay.') +
        '</i></p><div class="returnNote">The clock is ringing. Tap it to answer.</div>',
      'Try again',
      closeDialog
    )
    route = route.slice(0, bad)
    update()
  } else {
    connected = true
    weather(idx)
    id('line').textContent = answers[idx][4]
    id('who').textContent = 'Line clear   ✦   ' + answers[idx][0]
    chime()
    update()
  }
}
function ending(i) {
  const [name, a, b] = ends[i]
  if (!save.ends.includes(i)) save.ends.push(i)
  keep()
  show('ending')
  chime()
  id('ending').innerHTML =
    '<div><div class="crest">✧　END ' +
    num(i + 1) +
    ' / 04　✧</div><h2>' +
    name +
    '</h2><p>' +
    a +
    '</p><p>' +
    b +
    '</p><div class="stamp">' +
    save.ends.length +
    ' of 4 endings found</div><button class="dark" id="redial">Redial</button><button class="brass" id="finish">Title</button></div>'
  id('redial').onclick = () => {
    show('desk')
    call()
  }
  id('finish').onclick = title
}
function center(el) {
  const r = el.getBoundingClientRect(),
    b = board.getBoundingClientRect()
  return [
    ((r.left + r.width / 2 - b.left) * 1200) / b.width,
    ((r.top + r.height / 2 - b.top) * 456) / b.height,
  ]
}
function drawWires() {
  if (view !== 'desk' || crossing || invading) return
  const [sx, sy] = center(id('supply'))
  let d = '',
    plugs = ''
  const line = (x, y, n, col) => {
    const rail = 307 + n * 9
    const path =
      'M' +
      sx +
      ' ' +
      sy +
      ' C' +
      (sx + 62) +
      ' ' +
      (sy - 17) +
      ' ' +
      (sx + 2) +
      ' ' +
      rail +
      ' ' +
      (sx + 102) +
      ' ' +
      rail +
      ' S' +
      x +
      ' ' +
      (rail + 18) +
      ' ' +
      x +
      ' ' +
      y
    for (const [stroke, w] of [
      ['#031013', 14],
      [col, 9],
      ['#ffe6ae66', 2],
    ])
      d += '<path d="' + path + '" stroke="' + stroke + '" fill="none" stroke-width="' + w + '"/>'
    plugs +=
      '<circle cx="' +
      x +
      '" cy="' +
      y +
      '" r="20" fill="' +
      col +
      '" stroke="#f2c680" stroke-width="3"/><text x="' +
      x +
      '" y="' +
      (y + 8) +
      '" font-size="24" font-weight="bold" font-family="Georgia,serif" text-anchor="middle" fill="#fff3c8">' +
      (n + 1) +
      '</text>'
  }
  route.forEach((v, i) => {
    const [x, y] = center($('#port' + (v % 5) + ' .jack'))
    const offset = route.filter((r) => r % 5 === v % 5).length > 1 ? (v > 4 ? 18 : -18) : 0
    if (Math.floor(v / 5) !== side) {
      line(x, 312 + i * 7, i, v > 4 ? '#ae4935' : '#147470')
      return
    }
    line(x + offset, y, i, v > 4 ? '#ae4935' : '#147470')
  })
  if (drag && drag.live) line(drag.x, drag.y, route.length, '#7f552b')
  id('leads').innerHTML = d + plugs
}
function log() {
  const list = answers
    .slice(0, idx + Number(connected || invading || crossing))
    .map(
      ([name, , a], i) =>
        '<div class="entry"><span>' +
        num(i + 1) +
        '  ' +
        name +
        '</span><span>' +
        routeText(a) +
        '</span></div>'
    )
    .join('')
  dialog('Operator’s copy', 'Call log', list || '<p>The book is empty. The ink is still warm.</p>')
}
function hint() {
  if (crossing) return railwayHint()
  if (invading) return eyeHint()
  if (connected) {
    log()
    return
  }
  dialog(
    'Telephone service',
    'Operator’s tip',
    '<p>' +
      answers[idx][3] +
      '</p><p><i>' +
      (idx === 8
        ? 'When the wood runs out of answers, reach up. Remember the title.'
        : idx < 3
        ? 'Tap sockets in order and press Ring. Undo removes the last plug.'
        : 'Flip the lever to change sides. Plugs stay connected when you flip.') +
      '</i></p>'
  )
}
function settings() {
  wake()
  click()
  dialog(
    'Municipal telephone service',
    'Switchboard guide',
    '<p>Tap sockets in the order the caller needs. Press Ring to connect. Undo removes the last plug. From call 4, flip the lever to reach unlisted lines.</p><p>Keys 1–5 plug in. F flips. Backspace undoes. Enter rings. H gives a hint. L opens the log.</p>' +
      ['music', 'fx']
        .map(
          (k, i) =>
            '<label>' +
            (i ? 'Effects' : 'Music') +
            '<input type="range" min="0" max="100" value="' +
            save[k] +
            '" id="' +
            k +
            '"></label>'
        )
        .join(''),
    'Return'
  )
  if (view !== 'title') {
    const home = document.createElement('button')
    home.className = 'link'
    home.textContent = 'End shift & return to title'
    home.onclick = title
    paper.append(home)
  }
  for (const k of ['music', 'fx']) {
    id(k).oninput = (e) => {
      save[k] = +e.target.value
      wake()
      keep()
    }
    id(k).onchange = click
  }
}
for (let k = 0; k < 5; k++) {
  const btn = document.createElement('button')
  btn.id = 'port' + k
  btn.onclick = (e) => {
    if (!blockClick || !e.detail) add(k)
  }
  id('ports').append(btn)
}
id('settings').onclick = settings
id('flip').onclick = flip
id('undo').onclick = undo
id('hint').onclick = hint
id('ring').onclick = ring
id('book').onclick = log
let blockClick = false
board.onpointerdown = (e) => {
  if (crossing || invading || connected || drag || !e.target.closest('.port,#supply')) return
  drag = { fromX: e.clientX, fromY: e.clientY, live: false, pointer: e.pointerId }
}
board.onpointermove = (e) => {
  if (!drag || drag.pointer !== e.pointerId) return
  if (!(e.buttons & 1)) {
    drag = null
    drawWires()
    return
  }
  if (!drag.live && Math.hypot(e.clientX - drag.fromX, e.clientY - drag.fromY) < 10) return
  if (!drag.live) board.setPointerCapture(e.pointerId)
  drag.live = true
  const r = board.getBoundingClientRect()
  drag.x = ((e.clientX - r.left) * 1200) / r.width
  drag.y = ((e.clientY - r.top) * 456) / r.height
  drawWires()
}
window.addEventListener('pointerup', (e) => {
  if (!drag || drag.pointer !== e.pointerId) return
  const live = drag.live
  drag = null
  if (live) {
    blockClick = true
    setTimeout(() => (blockClick = false), 100)
    const dest = document.elementFromPoint(e.clientX, e.clientY)?.closest('.port')
    if (dest) add(+dest.id.slice(4))
    else drawWires()
  }
})
window.addEventListener('pointercancel', () => {
  drag = null
  drawWires()
})
let holdTimer,
  held = false
const luna = id('luna')
function holdMoon() {
  if (idx !== 8 || held || view !== 'desk' || !mod.hidden) return
  held = true
  luna.classList.add('holding')
  tone(98, 0.09, 1.9, 0, 196)
  holdTimer = setTimeout(() => {
    if (!held || !mod.hidden || view !== 'desk') return
    releaseMoon()
    ending(3)
  }, 1650)
}
function releaseMoon() {
  held = false
  clearTimeout(holdTimer)
  luna.classList.remove('holding')
}
luna.onpointerdown = (e) => {
  luna.setPointerCapture(e.pointerId)
  holdMoon()
}
luna.onpointerup = luna.onpointercancel = releaseMoon
luna.oncontextmenu = (e) => e.preventDefault()
luna.onclick = () => {
  if (view !== 'desk') return
  if (vision >= 0) return look(vision)
  const lines = [
    'The moon is listening on another extension.',
    'A tiny voice says, “Please don’t keep me waiting.”',
    'Somebody has drawn a door on the moon. There’s a little triangle of light underneath.',
    'The moon whispers, “When you hear yourself, hold on to me.”',
  ]
  dialog(
    'Private extension',
    'The line is open',
    '<p>' +
      (idx === 8
        ? '“A little longer, please. Hold me down until the line goes quiet.”'
        : lines[moonTaps++ % lines.length]) +
      '</p>'
  )
}
luna.onkeydown = (e) => {
  if ([' ', 'Enter'].includes(e.key)) {
    e.preventDefault()
    if (!e.repeat) holdMoon()
  }
}
luna.onkeyup = (e) => {
  if ([' ', 'Enter'].includes(e.key)) {
    e.preventDefault()
    if (held) {
      releaseMoon()
      luna.click()
    } else if (idx !== 8) luna.click()
  }
}
window.addEventListener('blur', releaseMoon)
window.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return
  const k = e.key.toLowerCase()
  if (k === 'escape') {
    e.preventDefault()
    if (!mod.hidden) closeDialog()
    else settings()
    return
  }
  if (!mod.hidden || e.repeat || view !== 'desk' || held) return
  if (k === 'enter' && e.target.closest('button')) return
  const actions = { f: flip, h: hint, l: log, backspace: undo, enter: ring }
  if (k >= '1' && k <= '5' && k.length === 1) {
    e.preventDefault()
    document.activeElement.blur()
    add(+k - 1)
  } else if (actions[k]) {
    e.preventDefault()
    actions[k]()
  }
})
window.addEventListener('resize', drawWires)
let rain = id('rain'),
  pen = rain.getContext('2d')
let drops = Array.from({ length: 180 }, () => [
  Math.random() * 1280,
  Math.random() * 850,
  4 + Math.random() * 5,
])
let last = 0
function drizzle(t) {
  requestAnimationFrame(drizzle)
  if (t - last < 33 || document.hidden) return
  last = t
  pen.clearRect(0, 0, 1200, 800)
  pen.save()
  if (view === 'desk') {
    pen.beginPath()
    pen.rect(770, 0, 430, 344)
    pen.clip()
  }
  pen.strokeStyle = '#eee0b92d'
  pen.lineWidth = 1.2
  pen.beginPath()
  for (let p of drops) {
    const up = view === 'desk' && (vision === 4 || idx === 8)
    p[1] += up ? -p[2] : p[2]
    p[0] -= p[2] * 0.25
    if (p[1] < -31 || p[0] < -20) {
      p[1] = up ? 845 : -30
      p[0] = Math.random() * 1440
    }
    if (p[1] > 850) {
      p[1] = -30
      p[0] = Math.random() * 1440
    }
    pen.moveTo(p[0], p[1])
    pen.lineTo(p[0] - p[2] * 0.75, p[1] + p[2] * 3)
  }
  pen.stroke()
  pen.restore()
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) requestAnimationFrame(drizzle)
title()
