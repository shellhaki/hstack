// Runs inside the page. window.__gate(tokens) returns {errors, warnings, allows}.
// Each item: {rule, selector, found, fix}. Width is added by gate.mjs.
window.__gate = function (tokens) {
  const errors = [], warnings = [], allows = []
  const sizes = [...new Set(tokens.type.map(t => t.size))]
  const weights = tokens.weights
  const spacing = tokens.spacing
  const radii = [...new Set(Object.values(tokens.radius))]
  const nearest = (list, v) => list.reduce((a, b) => Math.abs(b - v) < Math.abs(a - v) ? b : a)
  const px = (v) => Math.round(parseFloat(v) * 100) / 100

  function selector(el) {
    if (el.id) return '#' + el.id
    const parts = []
    let node = el
    while (node && node !== document.body && parts.length < 4) {
      let part = node.tagName.toLowerCase()
      const cls = [...node.classList].slice(0, 2)
      if (cls.length) part += '.' + cls.join('.')
      const parent = node.parentElement
      if (parent) {
        const same = [...parent.children].filter(c => c.tagName === node.tagName)
        if (same.length > 1) part += ':nth-of-type(' + (same.indexOf(node) + 1) + ')'
      }
      parts.unshift(part)
      node = parent
    }
    return parts.join(' > ') || 'body'
  }
  const style = (el) => getComputedStyle(el)
  function visible(el) {
    const s = style(el), r = el.getBoundingClientRect()
    return s.display !== 'none' && s.visibility !== 'hidden' && r.width > 0 && r.height > 0
  }
  const directText = (el) => [...el.childNodes]
    .filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').trim().replace(/\s+/g, ' ')
  const all = [...document.querySelectorAll('body *')].filter(visible)

  function allowed(el, rule) {
    let node = el
    while (node && node !== document.body) {
      const attr = node.getAttribute && node.getAttribute('data-gate-allow')
      if (attr) {
        for (const part of attr.split(';')) {
          const m = part.trim().match(/^([\w-]+):\s*(.+)$/)
          if (m && m[1] === rule) {
            allows.push({ rule, selector: selector(node), reason: m[2] })
            return true
          }
        }
      }
      node = node.parentElement
    }
    return false
  }
  function report(list, rule, el, found, fix) {
    if (allowed(el, rule)) return
    list.push({ rule, selector: selector(el), found: String(found), fix })
  }
  const err = (rule, el, found, fix) => report(errors, rule, el, found, fix)
  const warn = (rule, el, found, fix) => report(warnings, rule, el, found, fix)

  function parseColor(str) {
    const m = String(str).match(/rgba?\(([^)]+)\)/)
    if (!m) return null
    const parts = m[1].split(/[,\/]/).map(x => parseFloat(x))
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 }
  }
  const saturated = (c) => c && Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b) > 60
  function luminance(c) {
    const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b)
  }
  function effectiveBg(el) {
    let layers = [], node = el
    while (node) {
      const s = style(node)
      if (/gradient|url\(/.test(s.backgroundImage)) return { unknown: true }
      const c = parseColor(s.backgroundColor)
      if (c && c.a > 0) {
        layers.push(c)
        if (c.a >= 1) break
      }
      node = node.parentElement
    }
    let base = { r: 255, g: 255, b: 255, a: 1 }
    for (const c of layers.reverse())
      base = { r: c.r * c.a + base.r * (1 - c.a), g: c.g * c.a + base.g * (1 - c.a),
        b: c.b * c.a + base.b * (1 - c.a), a: 1 }
    return { color: base }
  }

  // sideways-scroll
  if (document.documentElement.scrollWidth > window.innerWidth + 1)
    err('sideways-scroll', document.body,
      document.documentElement.scrollWidth + 'px wide at ' + window.innerWidth + 'px',
      'make content fit ' + window.innerWidth + 'px: wrap, shrink or scroll the wide part only')

  const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\uFE0F]/u
  const MONO = /mono|courier|consolas|menlo|monaco/i

  for (const el of all) {
    const s = style(el)
    const text = directText(el)
    const tag = el.tagName.toLowerCase()

    if (text) {
      const size = px(s.fontSize)
      if (!sizes.includes(size))
        err('type-size', el, size + 'px', 'use ' + nearest(sizes, size) + 'px')
      const weight = parseInt(s.fontWeight) || 400
      if (!weights.includes(weight))
        err('font-weight', el, weight, 'use weight ' + nearest(weights, weight))
      if (s.textTransform === 'uppercase')
        err('uppercase', el, '"' + text.slice(0, 40) + '"', 'remove text-transform: uppercase')
      // contrast
      const bg = effectiveBg(el)
      if (bg.unknown) {
        warn('contrast-unknown', el, '"' + text.slice(0, 40) + '" over image or gradient',
          'check by eye')
      } else {
        const fg = parseColor(s.color)
        if (fg) {
          const [x, y] = [luminance(fg), luminance(bg.color)].sort((a, b) => b - a)
          const ratio = (x + 0.05) / (y + 0.05)
          const large = size >= 24 || (size >= 18.7 && weight >= 700)
          const min = large ? 3 : 4.5
          if (ratio < min)
            err('contrast', el, ratio.toFixed(2) + ':1 for "' + text.slice(0, 40) + '"',
              'darken or lighten the text or background to reach ' + min + ':1')
        }
      }
      // eyebrow
      const next = el.nextElementSibling
      const words = text.split(' ').length
      if (next && /^H[12]$/.test(next.tagName) && words >= 1 && words <= 4 && size <= 14 &&
          tag !== 'a' && tag !== 'time' && !el.closest('nav') &&
          !/breadcrumb/i.test(el.className || ''))
        err('eyebrow', el, '"' + text + '" before ' + next.tagName.toLowerCase(),
          'delete the eyebrow label; the heading stands alone')
      // zero-number
      if (/^0[1-9]$/.test(text) && !el.closest('table, code, time') &&
          !['input', 'time', 'code'].includes(tag))
        err('zero-number', el, text, 'delete the zero-padded number')
    }

    // spacing: padding and gap only
    if (!['ul', 'ol'].includes(tag)) {
      for (const prop of ['paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft']) {
        const v = px(s[prop])
        if (v !== 0 && v !== 1 && !spacing.includes(v))
          err('spacing', el, prop + ' ' + v + 'px', 'use ' + nearest(spacing, v) + 'px')
      }
    }
    for (const prop of ['rowGap', 'columnGap']) {
      if (s[prop] === 'normal') continue
      const v = px(s[prop])
      if (v !== 0 && v !== 1 && !spacing.includes(v))
        err('spacing', el, prop + ' ' + v + 'px', 'use ' + nearest(spacing, v) + 'px')
    }
    // radius
    for (const prop of ['borderTopLeftRadius', 'borderTopRightRadius',
      'borderBottomRightRadius', 'borderBottomLeftRadius']) {
      const raw = s[prop]
      if (raw === '50%') continue
      const v = px(raw)
      if (v === 0 || v >= 999 || radii.includes(v)) continue
      err('radius', el, v + 'px', 'use ' + nearest(radii.filter(r => r < 999), v) + 'px')
      break
    }
    // emoji
    if (/^h[1-6]$/.test(tag) || tag === 'button' || tag === 'a' ||
        /(^|\s)(badge|card)(\s|$|-)/i.test(el.className || '')) {
      const m = (el.textContent || '').match(EMOJI)
      if (m) err('emoji', el, m[0], 'remove the emoji; use words or a real icon')
    }
    // gradients
    const clip = s.webkitBackgroundClip || s.backgroundClip
    if (/gradient/.test(s.backgroundImage) && clip === 'text')
      err('gradient-text', el, 'gradient clipped to text', 'use one solid text color')
    const buttonLike = tag === 'button' || (tag === 'a' &&
      (el.getAttribute('role') === 'button' || /btn|button/i.test(el.className || '')))
    if (buttonLike && /gradient/.test(s.backgroundImage))
      err('gradient-button', el, 'gradient background', 'use the solid primary color')
    // glow
    if (s.boxShadow && s.boxShadow !== 'none') {
      for (const shadow of s.boxShadow.split(/,(?![^(]*\))/)) {
        const color = parseColor(shadow)
        const lengths = shadow.replace(/rgba?\([^)]+\)/, '').match(/-?[\d.]+px/g) || []
        const blur = lengths.length >= 3 ? parseFloat(lengths[2]) : 0
        if (blur >= 24 && saturated(color))
          err('glow', el, 'box-shadow blur ' + blur + 'px in a saturated color',
            'remove the glow or use a neutral shadow under 24px blur')
      }
    }
    // side-stripe
    const bw = ['borderLeftWidth', 'borderTopWidth', 'borderRightWidth', 'borderBottomWidth']
      .map(p => px(s[p]))
    if (bw[0] >= 2 && bw[0] > bw[1] && bw[0] > bw[2] && bw[0] > bw[3] &&
        saturated(parseColor(s.borderLeftColor)))
      err('side-stripe', el, bw[0] + 'px saturated left border',
        'use one border color and width on all sides, or none')
    // vague-button
    if (buttonLike) {
      const label = (el.textContent || '').trim().replace(/\s+/g, ' ')
      if (/^(submit|click here|ok|learn more|get started)$/i.test(label))
        err('vague-button', el, '"' + label + '"',
          'name the action, like "Create project"')
    }
    // mono-ui
    if ((/^h[1-4]$/.test(tag) || ['nav', 'button', 'label'].includes(tag)) &&
        MONO.test(s.fontFamily) && !el.closest('code, kbd, pre'))
      err('mono-ui', el, s.fontFamily.split(',')[0],
        'use the sans font; monospace is for code, commands and IDs')
    // endless-motion
    if (/infinite/.test(s.animationIterationCount) &&
        el.getAttribute('role') !== 'progressbar' && !el.closest('[aria-busy="true"]'))
      err('endless-motion', el, 'animation-iteration-count: infinite',
        'stop the animation after it gives feedback, or remove it')
    // small-target + no-name
    const interactive = ['button', 'input', 'select', 'textarea'].includes(tag) ||
      (tag === 'a' && el.hasAttribute('href')) || el.getAttribute('role') === 'button'
    if (interactive) {
      const r = el.getBoundingClientRect()
      const inlineLink = tag === 'a' && el.closest('p, li, td')
      if (!inlineLink && (r.height < 40 || r.width < 24))
        err('small-target', el, Math.round(r.width) + 'x' + Math.round(r.height) + 'px',
          'make the target at least 40px tall')
      const name = (el.getAttribute('aria-label') || el.textContent || '').trim() ||
        el.getAttribute('aria-labelledby') || el.getAttribute('title') ||
        (el.id && document.querySelector('label[for="' + el.id + '"]')?.textContent.trim()) ||
        el.closest('label')?.textContent.trim()
      if (!name)
        err('no-name', el, tag + ' with no accessible name',
          'add visible text or an aria-label that names the action')
    }
    if (tag === 'img' && !el.hasAttribute('alt'))
      err('no-name', el, 'img with no alt', 'add alt text, or alt="" if decorative')
  }

  // nested-modal
  const dialogs = all.filter(el =>
    (el.tagName === 'DIALOG' && el.open) ||
    (el.getAttribute('role') === 'dialog' && el.getAttribute('aria-modal') === 'true'))
  if (dialogs.length > 1)
    err('nested-modal', dialogs[1], dialogs.length + ' open dialogs',
      'close the first dialog; never nest modals')

  // text-card-grid + stats + competing-buttons: sibling groups
  for (const parent of all) {
    const kids = [...parent.children].filter(visible)
    if (kids.length >= 3) {
      const textCards = kids.filter(k =>
        k.querySelector('h3, h4') && k.querySelector('p') &&
        !k.querySelector('a, button, img, pre, code, table, input, select, textarea'))
      if (textCards.length >= 3 && textCards.length === kids.length)
        err('text-card-grid', parent, kids.length + ' heading-and-text cards',
          'show the real product instead: a screen, code output, or one walkthrough')
      const stats = kids.filter(k => {
        const t = (k.textContent || '').trim()
        const first = k.querySelector('*')
        return /^[\d][\d,.]*\s*(k|m|%|\/|x|\+)/i.test(t) &&
          (px(style(k).fontSize) >= 20 || (first && px(style(first).fontSize) >= 20))
      })
      if (stats.length >= 3)
        warn('stats', parent, stats.length + ' stat blocks', 'prove the source or delete')
    }
    const filled = kids.filter(k => {
      const tag = k.tagName.toLowerCase()
      if (!(tag === 'button' || (tag === 'a' && /btn|button/i.test(k.className || '')))) return false
      const bg = parseColor(style(k).backgroundColor)
      return bg && bg.a >= 1 && luminance(bg) < 0.5
    })
    if (filled.length > 1)
      err('competing-buttons', parent, filled.length + ' filled buttons side by side',
        'keep one filled primary button; make the rest quiet')
  }

  // competing-buttons in nav: a filled nav button competes with the page primary
  const isFilled = (el) => {
    const tag = el.tagName.toLowerCase()
    if (!(tag === 'button' || (tag === 'a' && /btn|button/i.test(el.className || '')))) return false
    const bg = parseColor(style(el).backgroundColor)
    return bg && bg.a >= 1 && luminance(bg) < 0.5
  }
  const navFilled = all.filter(el => isFilled(el) && el.closest('nav, header'))
  const otherFilled = all.filter(el => isFilled(el) && !el.closest('nav, header'))
  if (navFilled.length && otherFilled.length)
    err('competing-buttons', navFilled[0],
      'filled button in nav plus ' + otherFilled.length + ' filled button(s) on the page',
      'make the nav action a plain link; keep one filled primary button')

  // nested-border: any bordered box inside a bordered ancestor, code blocks included
  const bordered = (el) => ['borderTopWidth', 'borderRightWidth', 'borderBottomWidth',
    'borderLeftWidth'].every(p => px(style(el)[p]) >= 1)
  for (const el of all) {
    if (['input', 'button', 'table', 'select', 'textarea'].includes(el.tagName.toLowerCase())) continue
    if (el.closest('table')) continue
    if (!bordered(el)) continue
    let node = el.parentElement
    while (node && node !== document.body) {
      if (bordered(node)) {
        err('nested-border', el, 'bordered box inside a bordered box',
          'remove one of the borders')
        break
      }
      node = node.parentElement
    }
  }

  // accent-status: status words must not wear the primary (action) color
  const hexRgb = (hex) => {
    const m = String(hex).match(/^#([0-9a-f]{6})$/i)
    return m ? [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16)) : null
  }
  const primaries = [tokens.light?.primary, tokens.dark?.primary].map(hexRgb).filter(Boolean)
  for (const el of all) {
    const text = directText(el)
    if (!/\b(pass|passed|success|error|failed|failure)\b/i.test(text)) continue
    const fg = parseColor(style(el).color)
    if (fg && primaries.some(p => Math.abs(p[0] - fg.r) < 2 &&
        Math.abs(p[1] - fg.g) < 2 && Math.abs(p[2] - fg.b) < 2))
      err('accent-status', el, '"' + text.slice(0, 40) + '" in the primary color',
        'use the success or destructive color for status; primary is for actions')
  }

  // text-in-padding: text must stay inside the container content box
  for (const el of all) {
    const tag = el.tagName.toLowerCase()
    if (!['p', 'li', 'h1', 'h2', 'h3', 'h4', 'a', 'button', 'summary', 'td', 'th',
      'pre', 'code', 'span', 'div'].includes(tag)) continue
    if (tag === 'div' && el.children.length) continue
    const padR = px(style(el).paddingRight)
    if (padR < 8 || !(el.textContent || '').trim()) continue
    const range = document.createRange()
    range.selectNodeContents(el)
    const textRight = range.getBoundingClientRect().right
    const box = el.getBoundingClientRect()
    if (textRight > box.right - padR + 1)
      err('text-in-padding', el,
        'text ends ' + Math.round(textRight - (box.right - padR)) +
          'px into the right padding',
        'wrap or shorten the text so it ends before the padding')
  }

  // section-gap: visible space between main sections
  const main = document.querySelector('main')
  if (main) {
    const sections = [...main.querySelectorAll(':scope > section')].filter(visible)
    const maxGap = Math.max(...spacing) * 1.25
    for (let i = 1; i < sections.length; i++) {
      const prev = sections[i - 1].getBoundingClientRect()
      const next = sections[i].getBoundingClientRect()
      const gap = (next.top + px(style(sections[i]).paddingTop)) -
        (prev.bottom - px(style(sections[i - 1]).paddingBottom))
      if (gap > maxGap)
        err('section-gap', sections[i],
          Math.round(gap) + 'px visible space before this section',
          'keep section space at or under ' + Math.round(maxGap) +
            'px total, not that much from each section')
    }
    // repeated-form: same kind of box in 3+ sections
    const kinds = { terminal: 'pre', table: 'table', form: 'form' }
    for (const [kind, sel] of Object.entries(kinds)) {
      const withKind = sections.filter(s => s.querySelector(sel))
      if (withKind.length >= 3)
        warn('repeated-form', withKind[2],
          withKind.length + ' sections show a ' + kind + ' box',
          'change the form or merge them')
    }
  }

  // edge-align at desktop: logo, main content and footer share edges
  if (window.innerWidth >= 1400 && main) {
    const textRect = (el) => {
      if (!el) return null
      const range = document.createRange()
      range.selectNodeContents(el)
      const r = range.getBoundingClientRect()
      return r.width ? r : el.getBoundingClientRect()
    }
    const nav = document.querySelector('nav, header')
    const footer = document.querySelector('footer')
    const heading = main.querySelector('h1, h2')
    if (nav && footer && heading) {
      const logo = nav.querySelector('a')
      const navLinks = [...nav.querySelectorAll('a')].filter(visible)
      const footLinks = [...footer.querySelectorAll('a')].filter(visible)
      const footFirst = footer.querySelector('a, span, p')
      const painted = (el) => {
        const s = style(el)
        const bg = parseColor(s.backgroundColor)
        return bordered(el) || (bg && bg.a > 0 && el.tagName !== 'SECTION')
      }
      const contentRight = Math.max(...[...main.querySelectorAll('*')]
        .filter(el => visible(el) && painted(el) &&
          el.getBoundingClientRect().width > 300 &&
          el.getBoundingClientRect().width < window.innerWidth - 4)
        .map(el => el.getBoundingClientRect().right), 0)
      const lefts = [textRect(logo)?.left, textRect(heading)?.left, textRect(footFirst)?.left]
        .filter(v => v != null)
      const rights = [textRect(navLinks[navLinks.length - 1])?.right, contentRight,
        textRect(footLinks[footLinks.length - 1])?.right].filter(v => v)
      const spread = (list) => Math.max(...list) - Math.min(...list)
      if (lefts.length === 3 && spread(lefts) > 2)
        err('edge-align', heading,
          'left edges differ by ' + Math.round(spread(lefts)) + 'px (logo, content, footer)',
          'align logo, main content and footer text to the same left edge')
      if (rights.length === 3 && spread(rights) > 2)
        err('edge-align', footer,
          'right edges differ by ' + Math.round(spread(rights)) + 'px (nav, content, footer)',
          'align nav, main content and footer to the same right edge')
    }
  }

  // repeated-text
  const seen = new Map()
  for (const el of all) {
    if (el.closest('nav, footer')) continue
    const text = directText(el)
    for (const sentence of text.split(/[.!?]\s+/)) {
      const clean = sentence.trim().toLowerCase()
      if (clean.split(' ').length >= 6) {
        if (seen.has(clean) && seen.get(clean) !== el)
          warn('repeated-text', el, '"' + sentence.trim().slice(0, 60) + '"',
            'state each fact once; delete the repeat')
        else seen.set(clean, el)
      }
    }
  }

  // badge-noise
  for (const list of all.filter(el => ['UL', 'OL', 'TABLE', 'TBODY'].includes(el.tagName))) {
    const rows = [...list.querySelectorAll(':scope > li, :scope > tr')]
    if (rows.length < 3) continue
    const badges = rows.map(r => r.querySelector('[class*="badge"]')?.textContent.trim())
    if (badges.every(b => b) && new Set(badges).size === 1)
      warn('badge-noise', list, 'every row has badge "' + badges[0] + '"',
        'a badge marks an exception; remove it from normal rows')
  }

  // data-gate-allow budget
  const allowUses = document.querySelectorAll('[data-gate-allow]').length
  if (allowUses > 2)
    errors.push({ rule: 'gate-allow', selector: 'body',
      found: allowUses + ' data-gate-allow uses',
      fix: 'at most 2 per page; fix the rest instead of allowing them' })

  const dedupe = (list) => [...new Map(list.map(i =>
    [i.rule + '|' + i.selector + '|' + i.found, i])).values()]
  return { errors: dedupe(errors), warnings: dedupe(warnings),
    allows: dedupe(allows.map(a => ({ ...a, found: a.reason }))) }
}
