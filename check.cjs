const assert = require('node:assert/strict')
const fs = require('node:fs')
const { Script } = require('node:vm')

const html = fs.readFileSync('dist/index.html', 'utf8')
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
assert.equal(scripts.length, 1, 'Expected one inline script')
new Script(scripts[0][1], { filename: 'game.js' })
assert.ok(!/@@\w+@@/.test(html), 'Unfilled template placeholder')
for (const file of ['night.png', 'faces.png', 'visions0.png', 'visions1.png', 'hold.mp3']) {
  const bytes = fs.readFileSync('art/' + file)
  const type = file.endsWith('.png') ? 'image/png' : 'audio/mpeg'
  assert.ok(bytes.length && html.includes('data:' + type + ';base64,' + bytes.toString('base64')),
    'Missing embedded asset ' + file)
}
console.log('Checked the game script, four illustrations and soundtrack.')
