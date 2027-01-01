// hstack-ui: run inside the rendered page to find what source checks cannot see.
// Playwright: await page.addScriptTag({ path: "<skill>/tools/probe.js" })
//             await page.evaluate(() => hstackProbe.check())
//             await page.evaluate(() => hstackProbe.mark())      before an action
//             await page.evaluate(() => hstackProbe.moved())     after it
// Or paste the file into a browser console. It only reads the page.
// Findings are places to look at, not verdicts. An empty list does not mean the page is good.
globalThis.hstackProbe = (() => {
  const all = root => [...root.querySelectorAll("*")];
  const box = el => el.getBoundingClientRect();
  function visible(el) {
    const r = box(el), style = getComputedStyle(el);
    // A skip link waits above the page until it has focus.
    if (r.bottom + scrollY <= 0 || r.right + scrollX <= 0) return false;
    return r.width > 1 && r.height > 1 && style.visibility === "visible" && Number(style.opacity) > 0;
  }
  function name(el) {
    const label = (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40);
    const type = typeof el.className === "string" && el.className ? "." + el.className.trim().split(/\s+/)[0] : "";
    return `${el.tagName.toLowerCase()}${el.id ? "#" + el.id : type}${label ? ` "${label}"` : ""}`;
  }
  const solid = color => !/^(transparent|rgba\(.*,\s*0\))$/.test(color);
  // Any CSS color as [r, g, b, alpha], read back from a one pixel canvas.
  const pen = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  function rgba(color) {
    pen.clearRect(0, 0, 1, 1);
    pen.fillStyle = color;
    pen.fillRect(0, 0, 1, 1);
    return [...pen.getImageData(0, 0, 1, 1).data].map((part, i) => i === 3 ? part / 255 : part);
  }
  // The nearest opaque background an element sits on. Images and see-through layers are not followed.
  function behind(el) {
    for (let up = el.parentElement; up; up = up.parentElement) {
      const color = getComputedStyle(up).backgroundColor;
      if (rgba(color)[3] > 0.99) return color;
    }
    return "white";
  }
  function contrast(top, under) {
    const base = rgba(under), over = rgba(top);
    const light = color => color.slice(0, 3).map(c => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
      .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
    const [a, b] = [light(over.slice(0, 3).map((c, i) => c * over[3] + base[i] * (1 - over[3]))), light(base)];
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  }
  const media = "img,svg,canvas,video,iframe,input,textarea,select,button,meter,progress,hr";

  // Bottom edge of what a person can see inside an element: text, media and painted boxes.
  function inkBottom(el) {
    let bottom = -Infinity;
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    while (walker.nextNode()) {
      if (!walker.currentNode.data.trim() || !visible(walker.currentNode.parentElement)) continue;
      range.selectNodeContents(walker.currentNode);
      bottom = Math.max(bottom, range.getBoundingClientRect().bottom);
    }
    for (const child of all(el)) {
      if (!visible(child)) continue;
      const style = getComputedStyle(child);
      if (child.matches(media) || solid(style.backgroundColor) || style.backgroundImage !== "none" || parseFloat(style.borderBottomWidth)) {
        bottom = Math.max(bottom, box(child).bottom);
      }
    }
    return bottom;
  }

  function check() {
    const found = [];
    const add = (kind, el, detail) => found.push({ kind, element: name(el), detail });
    const root = document.documentElement;
    const elements = all(document.body).filter(visible);

    if (root.scrollWidth > root.clientWidth) add("sideways scroll", root, `${root.scrollWidth}px wide in ${root.clientWidth}px`);

    // Empty space left at the end of a painted box or a section.
    for (const el of elements) {
      const style = getComputedStyle(el);
      if (el.matches(media) || !(solid(style.backgroundColor) || parseFloat(style.borderBottomWidth) || el.tagName === "SECTION")) continue;
      const bottom = inkBottom(el);
      if (bottom === -Infinity) continue;
      const empty = Math.round(box(el).bottom - parseFloat(style.paddingBottom) - bottom);
      const limit = Math.max(64, parseFloat(style.paddingBottom));
      if (empty > limit) add("empty space", el, `${empty}px unused below its content`);
    }

    const controls = elements.filter(el => el.matches("a[href],button,input:not([type=hidden]),select,textarea,[role=button]"));
    for (const el of controls) {
      const r = box(el);
      const inText = el.matches("a") && getComputedStyle(el).display === "inline";
      if (!inText && (r.width < 24 || r.height < 24)) add("small target", el, `${Math.round(r.width)} x ${Math.round(r.height)}`);
    }

    // An icon-only control that says nothing to a screen reader.
    for (const el of controls) {
      const named = el.getAttribute("aria-label")?.trim() || el.getAttribute("aria-labelledby") || el.title || el.textContent.trim() ||
        el.labels?.length || el.querySelector("img[alt]:not([alt=''])") || (el.matches("input[type=submit],input[type=button]") && el.value);
      if (!named && !el.closest("[aria-hidden=true]")) add("no name", el, "needs visible text, a label or an aria-label");
    }

    // Filled buttons of one color that can be seen together compete for the same decision.
    const filled = new Map();
    for (const el of controls) {
      const r = box(el), style = getComputedStyle(el);
      if (!el.matches("a,button,[role=button]") || !solid(style.backgroundColor) || r.height < 28 || r.top + scrollY >= innerHeight) continue;
      if (el.closest("nav,[role=radiogroup],[role=tablist],[role=toolbar]") || el.disabled) continue;
      // Judge a button against what it sits on, so white counts on black and a panel-colored one never does.
      if (contrast(style.backgroundColor, behind(el)) < 3) continue;
      filled.set(style.backgroundColor, [...(filled.get(style.backgroundColor) ?? []), el]);
    }
    for (const list of filled.values()) {
      if (list.length > 1) add("competing buttons", list[0], `${list.length} filled alike on the first screen: ${list.map(name).join(", ")}`);
    }

    // Text that runs under a painted neighbor, such as a long title under a status label.
    const painted = elements.filter(el => solid(getComputedStyle(el).backgroundColor) && !el.closest("dialog,[popover]") && !/fixed|sticky|absolute/.test(getComputedStyle(el).position));
    const range = document.createRange();
    for (const el of elements) {
      const texts = [...el.childNodes].filter(node => node.nodeType === 3 && node.data.trim());
      for (const node of texts) {
        range.selectNodeContents(node);
        const rects = [...range.getClientRects()];
        const over = painted.find(other => {
          if (other.contains(el) || el.contains(other) || !(el.compareDocumentPosition(other) & 4)) return false;
          const b = box(other);
          return rects.some(a => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 &&
            Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > a.height * 0.4);
        });
        if (over) add("text covered", el, `runs under ${name(over)}`);
      }
    }

    // Rows of text cards with the same shape: heading plus paragraph, nothing shown.
    for (const el of elements) {
      const cards = [...el.children].filter(visible);
      if (cards.length < 3) continue;
      const plain = cards.filter(card => card.querySelector("h2,h3,h4") && card.querySelector("p") &&
        !card.querySelector("img,video,canvas,iframe,pre,table,form,input,button") &&
        ![...card.querySelectorAll("svg")].some(svg => box(svg).width > 48) &&
        // A picture can be drawn in HTML: a figure, or a painted box larger than an icon.
        !card.querySelector("figure") &&
        ![...card.querySelectorAll("*")].some(part => !part.querySelector("h2,h3,h4") && solid(getComputedStyle(part).backgroundColor) && box(part).width > 96 && box(part).height > 48));
      const widths = plain.map(card => Math.round(box(card).width));
      if (plain.length === cards.length && Math.max(...widths) - Math.min(...widths) <= 2) add("text card grid", el, `${cards.length} equal cards with nothing shown in them`);
    }
    return found;
  }

  let before = null;
  function mark() {
    before = { y: scrollY, places: new Map(all(document.body).filter(visible).map(el => [el, box(el).top + scrollY])) };
    return before.places.size;
  }
  // Report the outermost elements that shifted, and new content that landed off screen.
  function moved() {
    if (!before) throw Error("call hstackProbe.mark() before the action");
    const found = [];
    const shift = el => before.places.has(el) && el.isConnected ? Math.round(box(el).top + scrollY - before.places.get(el)) : 0;
    for (const el of before.places.keys()) {
      const by = shift(el);
      if (Math.abs(by) < 8 || !el.isConnected || !visible(el)) continue;
      const parent = el.parentElement;
      if (parent && before.places.has(parent) && shift(parent) === by) continue;
      if (before.places.get(el) - before.y >= innerHeight) continue; // began below the screen
      found.push({ kind: "moved", element: name(el), detail: `${by > 0 ? "down" : "up"} ${Math.abs(by)}px` });
    }
    const added = all(document.body).filter(el => visible(el) && !before.places.has(el) && !(el.parentElement && !before.places.has(el.parentElement)));
    for (const el of added) {
      const hidden = Math.round(box(el).bottom - innerHeight);
      if (hidden > 8) found.push({ kind: "result off screen", element: name(el), detail: `${hidden}px below the visible area` });
    }
    return found;
  }
  return { check, mark, moved };
})();
