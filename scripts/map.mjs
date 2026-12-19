// Run node scripts/map.mjs after editing plan.js. Keep the overview usable without JS.
import {readFileSync, writeFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {pathToFileURL} from 'node:url'

const site = new URL('../docs/', import.meta.url)
const filename = new URL('index.html', site)
const source = readFileSync(new URL('plan.js', site), 'utf8')
export const plan = runInNewContext(source, {window:{}}, {filename:'plan.js'})
const format = n => +n.toFixed(4)
const points = rows => rows.map(row=>row.map(format).join(',')).join(' ')

function mapLink(label, hash, [x,z], dx, dz, gate=false) {
  const width = label.length * 28 + 20
  return `<a href="walk.html#${hash}" aria-label="前往${label}"><g class="label ${gate?'gate':'stair'}" transform="translate(${format(x)} ${format(z)})"><line x2="${dx}" y2="${dz}"></line><circle r="9"></circle><rect x="${format(dx-width/2)}" y="${format(dz-22)}" rx="6" width="${width}" height="44"></rect><text x="${dx}" y="${format(dz+10)}">${label}</text></g></a>`
}

function overview() {
  const {corners, streets, gates, stairways} = plan
  const west = gates[5]
  return [
    `<polygon points="${points(corners)}" class="boundary"></polygon>`,
    ...streets.map(({p},i)=>`<polyline class="${i<8?'mainStreet':'smallStreet'}" points="${points(p)}"></polyline>`),
    `<path d="M${format(west.x)} ${format(west.z-12)}h-19 v24 h5 m9 0 h5" stroke="#776a52" stroke-width="6" fill="none"></path>`,
    `<path d="M${format(west.x)} ${format(west.z)}h-10 v36 l-6 -8 m6 8 l6 -8" fill="none" stroke="#a46037" stroke-width="4"></path>`,
    ...gates.map(({title,x,z},i)=>mapLink(title,'g'+(i+1),[x,z],x < -300 ? -82 : x > 300 ? 80 : 0,z > 214 ? 58 : 0,true)),
    ...stairways.map(({id,title,route})=>{
      const [x,z] = route[0]
      // Keep the stair labels alongside the corresponding gates, clear of landmarks.
      const [tx,tz] = {wall:[122,288], 'wall-g1':[435,-518], 'wall-g2':[435,-225],
        'wall-g3':[435,-73], 'wall-g5':[-375,168], 'wall-g6':[-435,-456],
        'wall-g7':[-435,-74], 'wall-north':[-95,-642]}[id]
      return mapLink(title,id,[x,z],format(tx-x),format(tz-z))
    })
  ].join('\n') + '\n'
}

export function syncMap(check=false) {
  const html = readFileSync(filename, 'utf8')
  const svg = html.indexOf('<svg id="overview"')
  const start = html.indexOf('<polygon', svg)
  const end = html.indexOf('<a href="walk.html#street"', start)
  if (svg<0 || start<svg || end<start || end>html.indexOf('</svg>',svg)) throw Error('Overview SVG boundaries missing')
  const expected = html.slice(0,start) + overview() + html.slice(end)
  if (html===expected) return
  if (check) throw Error('Overview does not match plan.js. Run node scripts/map.mjs')
  writeFileSync(filename, expected)
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) syncMap(process.argv.includes('--check'))
