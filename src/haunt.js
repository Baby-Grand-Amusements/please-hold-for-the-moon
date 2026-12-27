// Strange weather travels down the line. Each connection changes the next call.
const plates = [
  [
    'The deep end',
    'Something the size of a street goes by the window. Every lit bedroom rises and falls with its breathing.',
  ],
  [
    'Windfalls',
    'There is a little brass number on each pear. One is your extension. The stem has been neatly cut.',
  ],
  [
    'The 12:40',
    'The passengers are taking off their coats. They hang their reflections on hooks above the seats.',
  ],
  [
    'Milk teeth',
    'A moth is putting up wallpaper in a hollow tooth. If you stand quite still you can hear her smoothing out the corners.',
  ],
  [
    'The other upstairs',
    'It is raining into the sky. A boy stands at an upstairs window with a bucket, patiently catching the stars you drop.',
  ],
  [
    'Best before Tuesday',
    'The moon has dragged one finger down the inside of the glass. On the shelf next to him is an empty jar with a little brass chair in it.',
  ],
  [
    'Night staff',
    'The woman on the other side has her palm against the glass. When you lift your hand, she leaves hers where it is.',
  ],
  [
    'Vacancy',
    'The chair is still turning. A note on the desk reads, “If you hear yourself, hold on to the moon.”',
  ],
]
const times = [
  'Only the minute hand moves. It takes small bites out of the hour hand.',
  'The glass is wet on the inside. A tiny shoal scatters when you tap it.',
  'The pendulum is a pear on a length of hair.',
  'The missing minutes are folded behind the clock. Someone has written your name on the outside.',
  'The two hands are holding each other under the dial.',
  'It is still two minutes past two. On the other side of the glass, it is two minutes past you.',
  'You wind it once. The room takes one step backwards.',
  'The second hand is dragging a very small chair across the face.',
  'The clock has been unplugged for years. The ticking comes from your side of the desk.',
]
const callbacks = [
  'The sea wants to know which ear you held the receiver to. The other one has started taking on water.',
  'Someone is cutting a pear into quarters. With each cut, the room gets a little smaller.',
  'A porter found a suitcase full of teeth. Each one has a separate ticket. He wants to know if they count as a family.',
  'You hear a knock above your head, then one below your feet. The attic has found a way around.',
  '“Sorry to call so late. Do you happen to know who’s been taking bites out of me?”',
  'A faint trickling. Someone is pouring salt into the holes in the receiver. You taste it before you hear it.',
  '“We counted again,” says a tiny voice. “There’s room for one more.”',
  'Your own voice, several hours younger, is practicing how to say hello.',
  'Someone asks for five more minutes. They sound exactly like the house you grew up in.',
  'A soft blink. Your reflection in the brass is a fraction of a second late.',
]
let returnLine = null
function missed(n) {
  returnLine = n
  for(const delay of [.65,.86]){
    tone(794,.036,.36,delay)
    tone(812,.03,.4,delay)
  }
  id('time').classList.add('waiting')
  id('time').setAttribute('aria-label', 'Answer a call from ' + labels[n])
}
function clearLight() {
  returnLine = null
  id('time').classList.remove('waiting')
  id('time').setAttribute('aria-label', 'Inspect the clock')
}
let vision = -1,
  crossing = false,
  stowaway = -1,
  started = 0,
  clockCount = 0
const outside = id('outside'),
  desk = id('desk'),
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
function resetHaunt() {
  clearLight()
  crossing = false
  clockCount = 0
  vision = -1
  drag = null
  outside.replaceChildren()
  desk.classList.remove('crossing')
  weather(-1)
}
function plate(n) {
  const im = document.createElement('div')
  im.className = 'plateArt ' + (n < 4 ? 'early' : 'late')
  im.style.backgroundPosition = (n % 2 ? '99.7%' : '0.3%') + ' ' + (n % 4 > 1 ? '99.7%' : '0.3%')
  return im
}
function look(n) {
  click()
  const [name, story] = plates[n]
  dialog(
    'Through the glass  /  ' + num(n + 1),
    name,
    '<div class="glass"></div><p>' + story + '</p>',
    'Step back'
  )
  $('.glass').append(plate(n))
}
id('time').onclick = () => {
  tone(560, 0.06, 0.09, 0, 144)
  if (returnLine !== null) {
    const n = returnLine
    clearLight()
    markPorts()
    dialog(
      'Reverse charges  /  ' + labels[n],
      'They called back',
      '<p>' + callbacks[n] + '</p>',
      'Hang up'
    )
    return
  }
  const echo = clockCount++ > 1 ? ' The clock would like to know why you keep checking on it.' : ''
  dialog(
    'Maintenance slip  /  ' + id('time').textContent,
    'Correct local time',
    '<p>' + times[idx] + echo + '</p>'
  )
}
function markPorts() {
  for (let k = 0; k < 5; k++) {
    const b = id('port' + k)
    b.classList.toggle('scar', returnLine === k + 5 * side && !invading && !crossing)
  }
}
function weather(n) {
  const changed = n !== vision
  vision = n
  desk.dataset.weather = String(n)
  desk.classList.toggle('lastLine', idx === 8)
  luna.classList.toggle('inspect', n >= 0)
  luna.setAttribute('aria-label', n < 0 ? 'Look at the moon' : 'Look closer through the window')
  if (!changed && n >= 0) return
  started = performance.now()
  if (n < 0) outside.replaceChildren()
  else {
    const im = plate(n)
    outside.append(im)
    while (outside.children.length > 2) outside.firstChild.remove()
    if (!reduced) im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900 })
  }
  if (connected) {
    if (n === 0 || n === 2 || n === 5)
      for (let i = 0; i < 8; i++) tone(215 + 68 * (i % 3), 0.044, 0.23, 0.2 + i * 0.14, 540 + i * 49)
    if (n === 0) tone(130, 0.13, 2.3, 0.15, 57)
    if (n === 1) for (let i = 0; i < 3; i++) tone(170, 0.19, 0.33, 0.35 + i * 0.53, 41)
    if (n === 2) {
      tone(320, 0.07, 2.7, 0.28, 218)
      tone(329, 0.07, 2.7, 0.28, 229)
    }
    if (n === 3) for (let i = 0; i < 6; i++) tone(0, 0.018, 0.18, 0.4 + i * 0.14)
    if (n === 4 || n === 6 || n === 7) tone(106, 0.095, 2, 0.1, 50)
  }
  paintDesk(performance.now())
}
// A second outgoing call, between the public lines and the unlisted ones.
function train() {
  crossing = true
  connected = false
  route = []
  side = 0
  stowaway = (token * 2 + misses.length + save.night) % 5
  desk.classList.add('crossing')
  id('counter').textContent = 'Lost property'
  id('time').textContent = 'Low tide'
  id('who').textContent = 'The conductor calls back'
  id('line').textContent =
    '“Wait. Five got on, but only four came with reflections. Please tap the passenger who left theirs behind.”'
  id('flip').disabled = true
  id('toggleLabel').textContent = 'Offline'
  id('leads').replaceChildren()
  id('plate').textContent = 'Carriage 5'
  id('instructions').textContent = 'Look in the water beneath each seat.'
  id('route').innerHTML = '<i>Five passengers. Four reflections.</i>'
  id('hint').textContent = 'Hint ✧'
  id('ring').disabled = id('undo').disabled = true
  id('ring').textContent = 'In transit'
  for (let k = 0; k < 5; k++) {
    const b = id('port' + k)
    b.className = 'port passenger'
    b.disabled = false
    b.setAttribute('aria-pressed', 'false')
    const face = (k + token) % 5
    b.innerHTML =
      '<span class="seat">0' +
      (k + 1) +
      '</span><span class="figure"></span><span class="reflection"></span>'
    for (const f of b.querySelectorAll('.figure,.reflection'))
      f.style.backgroundPosition = (face % 3) * 50 + '% ' + Math.floor(face / 3) * 50 + '%'
    const missing = k === stowaway
    if (missing) b.querySelector('.reflection').remove()
    b.setAttribute(
      'aria-label',
      'Passenger ' + (k + 1) + (missing ? ', only ripples below' : ', with a reflection')
    )
  }
  tone(0, 0.09, 0.6)
  tone(59, 0.11, 1.2)
  paintDesk(performance.now())
}
function inspectPassenger(k) {
  if (k !== stowaway) {
    tone(205, 0.07, 0.55, 0, 97)
    id('instructions').textContent = 'Seat ' + (k + 1) + ' has a reflection. Look for empty water.'
    id('port' + k).disabled = true
    return
  }
  crossing = false
  desk.classList.remove('crossing')
  for (let k = 0; k < 5; k++) id('port' + k).removeAttribute('aria-label')
  tone(305, 0.1, 0.8, 0, 48)
  idx++
  call()
}
function railwayHint() {
  dialog(
    'Lost property',
    'Missing reflection',
    '<p>Check the water just below each brass window. Seat ' +
      (stowaway + 1) +
      ' has only ripples. Tap that passenger.</p>'
  )
}
// Ink on glass. Draw only in the spare space around the controls.
const ink = id('spill').getContext('2d')
const { sin, cos, PI } = Math
const brass = '#edc879',
  black = '#0a1b1a',
  centers = [286, 483, 679, 875, 1071]
let hand = { x: -1000, y: -1000 },
  tick = 0
function point(e) {
  const r = board.getBoundingClientRect()
  hand = { x: ((e.clientX - r.left) / r.width) * 1200, y: ((e.clientY - r.top) / r.height) * 456 }
  if (reduced) paintDesk(performance.now())
}
desk.addEventListener('pointermove', point)
desk.addEventListener('pointerdown', point)
desk.addEventListener('pointerleave', () => (hand = { x: -1000, y: -1000 }))
function stroke(path, color, w = 1) {
  ink.strokeStyle = color
  ink.lineWidth = w
  ink.stroke(new Path2D(path))
}
function fill(path, color, edge, w = 1) {
  const p = new Path2D(path)
  ink.fillStyle = color
  ink.fill(p)
  if (edge) {
    ink.lineWidth = w
    ink.strokeStyle = edge
    ink.stroke(p)
  }
}
function dot(x, y, r, color) {
  ink.fillStyle = color
  ink.beginPath()
  ink.arc(x, y, r, 0, 2 * PI)
  ink.fill()
}
function fish(x, y, size, phase) {
  ink.save()
  ink.translate(x, y)
  ink.scale(size, size)
  ink.rotate(0.09 * sin(phase))
  fill('M-17 0 Q-6 -16 20 0 Q-3 14 -17 0L-28 7 Q-25 0 -28 -8Z', black, brass, 1.4)
  stroke('M-16 0L7 0M7 -4Q3 0 7 4M1 -4L-3 0L1 4M-5 -4L-9 0L-5 4M-22 -2L-17 0L-22 2', brass, 1.3)
  dot(11, -1, 2, brass)
  ink.restore()
}
function flood(t, stage) {
  const boarding = crossing
  const y0 = boarding ? 238 : vision === 5 ? 277 : 233
  const y = y0 + (1 - stage) * 120
  const tide = vision === 5
  const g = ink.createLinearGradient(0, y, 0, 340)
  g.addColorStop(0, tide ? '#98ad641f' : '#45918f30')
  g.addColorStop(1, tide ? '#7696458f' : '#07343da3')
  for (let j = 0; j < 4; j++) {
    const p = new Path2D()
    for (let x = -5; x <= 1210; x += 5) {
      const height = y + j * 4 + 4 * sin(x * 0.029 + t * 1.3 + j * 0.4) + 2 * cos(x * 0.064 - t * 2)
      if (x === -5) p.moveTo(x, height)
      else p.lineTo(x, height)
    }
    ink.lineWidth = j == 0 ? 1.9 : 0.9
    ink.strokeStyle = tide ? '#dcd981ae' : '#83d3c6ab'
    ink.stroke(p)
    if (!j) {
      p.lineTo(1210, 350)
      p.lineTo(0, 350)
      ink.fillStyle = g
      ink.fill(p)
    }
  }
  for (let i = 0; i < 52; i++) {
    const x = ((i * 139) % 1150) + 23 + sin(t * 2 + i) * 5,
      yy = y + 94 - ((i * 39 + t * (7 + (i % 7))) % 107)
    ink.globalAlpha = stage * 0.55
    ink.beginPath()
    ink.arc(x, yy, 1.2 + (i % 4), 0, PI * 2)
    ink.stroke()
  }
  ink.globalAlpha = stage
  if (tide || boarding) return
  for (let i = 0; i < 14; i++) {
    const dir = i % 3 ? 1 : -1
    const x = ((i * 427 + t * (35 + i * 1.45)) % 1320) - 60
    let fx = dir > 0 ? x : 1200 - x
    let fy = y + 25 + Math.sin(i * 1.23 + t * 0.94) * 20 + (i % 4) * 10
    const dist = Math.hypot(fx - hand.x, fy - hand.y)
    const flee = Math.max(0, 105 - dist)
    fy += flee * 0.17
    fx += dir * flee * 0.34
    ink.globalAlpha =
      stage * (centers.some((cx) => Math.abs(fx - cx) < 44 && Math.abs(fy - 267) < 38) ? 0.22 : 0.84)
    fish(fx, fy, dir * (0.58 + (i % 5) * 0.115), t * 3 + i)
  }
}
function foliage(t, growth) {
  for (let j = 0; j < 2; j++) {
    ink.save()
    if (j) {
      ink.translate(1200, 0)
      ink.scale(-1, 1)
    }
    const vine = 'M0 186 Q17 71 115 90 T283 85 Q352 77 385 99 T554 90 Q592 63 633 87'
    ink.setLineDash([940 * growth, 1200])
    stroke(vine, black, 10)
    stroke(vine, '#a88140', 4)
    stroke(vine, '#393c22', 2)
    ink.setLineDash([])
    for (let i = 0; i < 28; i++) {
      const x = 18 + 21 * i
      const f = Math.min(1, Math.max(0, (growth * 715 - x) / 98))
      if (!f) continue
      const y = x < 80 ? 92 + 65 * (1 - x / 80) ** 2 : 94 + sin((x - 111) / 53) * 10
      ink.save()
      ink.translate(x, y)
      ink.scale(f, f)
      ink.rotate((i % 3 ? 0.5 : 2.7) + 0.4 * sin(i * 8) + 0.13 * cos(t + i))
      fill('M0 0Q11 -15 33 -6Q14 9 0 0', '#204736', '#d4ac5d', 1.15)
      stroke('M2 0L29 -6M12 -2L17 -7M17 -3L21 0', '#bd9d53')
      ink.restore()
    }
    ink.restore()
  }
  for (const [i, x] of [24, 185, 385, 581, 778, 974, 1170].entries()) {
    const f = Math.max(0, Math.min(1, growth * 2.9 - 1.4 - 0.36 * sin(i * 10)))
    if (!f) continue
    ink.save()
    ink.translate(x, 93)
    const near = Math.max(0, 100 - Math.hypot(hand.x - x, hand.y - 143))
    ink.rotate(0.065 * sin(2 * t + i) + near * 0.0045 * (hand.x < x ? -1 : 1))
    ink.scale(f, f)
    const len = 29 + 12 * cos(i * 2)
    stroke('M0 0Q5 10 0 ' + len, black, 4)
    stroke('M1 0Q6 10 1 ' + len, brass, 1.4)
    ink.translate(0, len)
    fill('M0 0C-10 0 -6 12 -15 20C-33 47 33 47 15 20C6 11 10 0 0 0', '#dfa74a', black, 2.6)
    stroke(
      'M-3 6Q-4 18 -12 21M-7 20L-13 28M-3 20L-13 32M8 20L-6 36M14 20L0 36M15 26L6 36M0 -1Q-14 -11 -18 1Q-10 5 0 -1',
      '#675122',
      1.4
    )
    dot(-6, 17, 2, '#ffea9c')
    ink.restore()
  }
}
function moth(t, x, y, s, i) {
  ink.save()
  ink.translate(x, y)
  ink.rotate(0.28 * sin(0.95 * t + i))
  ink.scale(s, s)
  const flutter = 0.58 + 0.42 * cos(11 * t + i * 4)
  for (const d of [-1, 1]) {
    ink.save()
    ink.scale(d * (0.24 + 0.76 * flutter), 1)
    fill('M1 0Q13 -9 24 5Q23 23 11 22L0 7Z', '#b08340', black, 2)
    fill('M1 -7Q9 -20 38 -20Q40 -2 25 7L3 8Z', '#eed498', black, 2)
    stroke(
      'M3 -6L34 -17M6 1L33 -6M5 6L24 3M28 -18Q34 -10 26 6M31 -18Q37 -10 29 4M6 9L12 20M12 9L17 18M17 8L21 14M0 -9Q3 -19 11 -24',
      black,
      1.4
    )
    dot(18, -7, 6, black)
    dot(18, -7, 4, '#c68838')
    dot(18, -7, 2.6, black)
    dot(17, -8, 1, '#fff4d2')
    ink.restore()
  }
  fill('M0 -13Q8 -4 0 18Q-8 -5 0 -13', black, '#e7bb73')
  ink.restore()
}
function swarm(t, f) {
  for (let i = 0; i < 10; i++) {
    let x = 600 + 565 * sin(i * 4 + t * 0.35),
      y = 137 + 93 * sin(i * 1.7 + t * 1.2)
    if (hand.x > 0 && i < 5) {
      x = hand.x + 72 * cos(t * 1.5 + i * 1.26)
      y = Math.max(10, Math.min(306, hand.y + 46 * sin(t * 1.65 + i * 1.26)))
    }
    const k = Math.min(1, Math.max(0, 2 * f - i * 0.06))
    y = Math.max(96, y)
    ink.globalAlpha = k * (y > 185 ? 0.33 : 0.86)
    moth(t, 483 + (x - 483) * k, 267 + (y - 267) * k, 0.4 + (i % 4) * 0.14, i)
  }
}
function upsideDown(t, f) {
  for (let i = 0; i < 54; i++) {
    let x = 22 + ((i * 189.54) % 1155),
      y = 333 - ((i * 89 + t * (14 + (i % 19))) % 333)
    ink.globalAlpha = f * 0.48 * Math.min(1, y / 45)
    stroke('M' + x + ' ' + y + 'l4 -14', '#b7d6c8')
  }
  // Inverted eaves just below the brass rail.
  for (let i = 0; i < 28; i++) {
    ink.save()
    ink.translate(24 + i * 43, 8)
    ink.scale(1, f)
    ink.globalAlpha = 0.98
    const h = 9 + ((i * 11) % 12)
    fill('M-19 0H19V' + h + 'L0 ' + (h + 15) + 'L-19 ' + h + 'Z', black, '#847145')
    for (let w = -11; w <= 11; w += 11) {
      ink.fillStyle = sin(i * 8 + w + t * 0.56) > 0.1 ? '#ffce73' : '#54462a'
      ink.fillRect(w - 2, 4, 4, 6)
    }
    ink.restore()
  }
}
function echoHand(t, f) {
  const x = hand.x < 0 ? 600 + 430 * sin(t * 0.62) : 1200 - hand.x,
    y = Math.max(85, Math.min(225, hand.y < 0 ? 170 : hand.y - 62))
  ink.save()
  ink.translate(x, y)
  ink.globalAlpha = f * 0.37
  ink.scale(-0.73, 0.73)
  fill(
    'M-4 167L-11 123Q-40 100 -55 68Q-60 57 -47 62L-24 83L-27 13Q-24 -2 -16 12L-8 58L-7 -4Q-3 -16 4 -5L7 55L14 5Q22 -5 25 9L22 61L37 32Q48 23 47 39L33 94L22 123L32 170Z',
    '#07161b',
    '#ffdb96',
    2
  )
  stroke(
    'M-7 71Q8 77 19 67M-10 82Q13 90 14 109M-24 83Q-8 94 -11 111M-15 118Q15 126 26 116M-24 31L-18 31M-2 11L3 11M18 19L22 18M34 53L39 54',
    '#bca16e',
    1.8
  )
  for (let i = 0; i < 8; i++) stroke('M' + (i * 4 - 4) + ' 160l-4 -25', '#ae8854')
  ink.restore()
}
function paintDesk(now) {
  ink.clearRect(0, 0, 1200, 456)
  if (view !== 'desk' || invading) return
  const t = reduced ? 2 : now / 1000,
    f = reduced ? 1 : Math.min(1, (now - started) / 1550)
  ink.save()
  ink.globalAlpha = f
  if ([0, 2, 5].includes(vision)) flood(t, f)
  if (vision === 1) foliage(t, f)
  if (vision === 3) swarm(t, f)
  if (vision === 4) upsideDown(t, f)
  if (vision === 6) echoHand(t, f)
  if (vision === 7 || idx === 8) {
    for (let i = 0; i < 7; i++) {
      ink.globalAlpha = f * 0.32
      const x = 1200 - ((38 * t + i * 231) % 1270)
      const h = 1 + 0.16 * sin(t + i)
      ink.save()
      ink.translate(x, 321)
      ink.scale(h, h)
      dot(0, -48, 6, black)
      fill('M-4 -42L6 -42L11 -14H-12Z', black, '#c7a668')
      for (const dir of [1, -1]) stroke('M0 -13L' + dir * sin(4 * t + i) * 9 + ' 0', black, 4)
      ink.restore()
    }
  }
  ink.restore()
}
function weatherFrame(t) {
  if (view === 'desk' && mod.hidden && !document.hidden && t - tick >= 32) {
    tick = t
    paintDesk(t)
  }
  requestAnimationFrame(weatherFrame)
}
if (!reduced) requestAnimationFrame(weatherFrame)
