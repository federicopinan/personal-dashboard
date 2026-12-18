const assert = require('node:assert/strict')
const fs = require('node:fs')

const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))
assert.equal(pkg.name, 'builderos')

const rootPage = fs.readFileSync('app/page.tsx', 'utf8')
assert.match(rootPage, /LandingPage/)

const appPage = fs.readFileSync('app/app/page.tsx', 'utf8')
assert.match(appPage, /<Dashboard userId="me" \/>/)

const bridge = fs.readFileSync('lib/tiles/tileBridge.ts', 'utf8')
assert.match(bridge, /window\.Vitality\s*=/)
assert.match(bridge, /window\.BuilderOS\s*=\s*window\.Vitality/)

const layout = fs.readFileSync('app/layout.tsx', 'utf8')
assert.match(layout, /title:\s*'builderOS'/)
assert.match(layout, /SmoothScroll/)
assert.doesNotMatch(layout, /next\/font\/google/)

assert.ok(fs.existsSync('app/template.tsx'), 'app/template.tsx route transition exists')
assert.ok(fs.existsSync('components/SmoothScroll.tsx'), 'components/SmoothScroll.tsx exists')

const grid = fs.readFileSync('app/app/DashboardGrid.tsx', 'utf8')
assert.doesNotMatch(grid, /Vitality dashboard/)

const manifest = fs.readFileSync('app/manifest.ts', 'utf8')
assert.match(manifest, /name:\s*'builderOS'/)
assert.match(manifest, /start_url:\s*'\/app'/)

for (const tile of ['vee', 'peak', 'sleep']) {
  assert.equal(
    fs.readFileSync(`public/tiles/${tile}.html`, 'utf8'),
    fs.readFileSync(`tiles-library/${tile}.html`, 'utf8'),
    `${tile}.html must match tiles-library/${tile}.html`
  )
}

console.log('builderOS rebrand and routing checks passed')
