import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const KEYS = ['name', 'useFor', 'source', 'license', 'fontSans', 'fontMono', 'type',
  'weights', 'spacing', 'radius', 'control', 'light', 'dark']
const COLORS = ['background', 'foreground', 'card', 'card-foreground', 'popover',
  'popover-foreground', 'primary', 'primary-foreground', 'secondary',
  'secondary-foreground', 'muted', 'muted-foreground', 'accent', 'accent-foreground',
  'destructive', 'border', 'input', 'ring']
const HEX = /^#[0-9a-f]{6}$/

for (const name of ['primer', 'carbon', 'shadcn']) {
  test(name + ' system shape', () => {
    const s = JSON.parse(readFileSync(
      new URL('../skills/hstack-ui/systems/' + name + '.json', import.meta.url), 'utf8'))
    assert.deepEqual(Object.keys(s).sort(), [...KEYS].sort())
    assert.equal(s.name, name)
    assert.ok(s.source.package && s.source.version && s.source.files.length > 0)
    assert.ok(s.license)
    for (const t of s.type) {
      assert.ok(t.role)
      for (const k of ['size', 'line', 'weight']) assert.equal(typeof t[k], 'number', k)
      assert.ok(s.weights.includes(t.weight), 'weight ' + t.weight + ' listed')
    }
    for (const n of [...s.weights, ...s.spacing]) assert.equal(typeof n, 'number')
    for (const k of ['small', 'control', 'card', 'overlay', 'pill'])
      assert.equal(typeof s.radius[k], 'number', 'radius.' + k)
    for (const k of ['height', 'heightTouch'])
      assert.equal(typeof s.control[k], 'number', 'control.' + k)
    for (const mode of ['light', 'dark']) {
      assert.deepEqual(Object.keys(s[mode]).sort(), [...COLORS].sort(), mode + ' keys')
      for (const c of COLORS) assert.match(s[mode][c], HEX, mode + '.' + c)
    }
  })
}
