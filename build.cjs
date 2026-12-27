const fs = require('node:fs')
const src = (f) => fs.readFileSync(f, 'utf8')
const embed = {
  notices: ['NOTICE.md', 'LICENSE']
    .map((file) => file + '\n\n' + src(file))
    .join('\n')
    .replaceAll('-->', '-- >'),
  style: src('src/style.css') + '\n' + src('src/haunt.css'),
  play: src('src/play.js') + '\n;\n' + src('src/haunt.js'),
}
for (const [key, file, type] of [
  ['night', 'night.png', 'image/png'],
  ['faces', 'faces.png', 'image/png'],
  ['early', 'visions0.png', 'image/png'],
  ['late', 'visions1.png', 'image/png'],
  ['music', 'hold.mp3', 'audio/mpeg'],
]) {
  embed[key] = 'data:' + type + ';base64,' + fs.readFileSync('art/' + file).toString('base64')
}
new Function(embed.play)
const html = src('src/index.html')
  .replace(/@@(style|play|notices)@@/g, (_, k) => embed[k])
  .replace(/@@(night|faces|early|late|music)@@/g, (_, k) => embed[k])
if (/@@\w+@@/.test(html)) throw Error('Incomplete bundle')
fs.mkdirSync('dist', { recursive: true })
fs.writeFileSync('dist/index.html', html)
