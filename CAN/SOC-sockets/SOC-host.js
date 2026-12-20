function createCanvas(root) {
  const live = new Map()
  const store = createLayoutStore((() => { try { return localStorage } catch { return null } })(), 'spqr.canvas.layout.v1')
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value))

  function connect(slot, adapter) {
    const key = JSON.stringify([adapter.component, adapter.instance])
    slot.onclick = () => {
      if (live.has(key)) return live.get(key).show()
      const panel = document.createElement('section')
      panel.setAttribute('aria-label', adapter.title)
      panel.innerHTML = `<header><strong></strong>
        <button>Stow</button><button>Close</button></header><article></article>`
      panel.querySelector('strong').textContent = adapter.title
      const [stow, close] = panel.querySelectorAll('button')
      const body = panel.querySelector('article')
      root.append(panel)
      const raise = installStacking(panel, live)
      let fixture, last
      let [width, height] = adapter.preferred
      let x = (innerWidth - width) / 2
      let y = 56

      function applyBounds(w = width, h = height, left = x, top = y, persist = false) {
        width = clamp(w, adapter.min[0], Math.min(innerWidth, adapter.max[0]))
        height = clamp(h, adapter.min[1], Math.min(innerHeight, adapter.max[1]))
        x = clamp(left, 0, innerWidth - width)
        y = clamp(top, 0, innerHeight - height)
        Object.assign(panel.style, {
          left: x + 'px', top: y + 'px', width: width + 'px', height: height + 'px'
        })
        fixture?.resize({x, y, width, height})
        if (!persist) return
        const {edge, free} = snap.state()
        store.save(key, edge && free ? {edge, free} : {edge: null, free: {left: x, top: y, width, height}})
      }

      const snap = createSnap(panel, adapter, slot, applyBounds)
      const saved = store.load(key)
      if (saved) snap.restoreSaved(saved)
      const resize = snap.resize
      function show() {
        if (panel.hidden) {
          panel.hidden = false
          resize()
          fixture?.resume()
        }
        raise()
        if (body.contains(last)) last.focus()
        if (!body.contains(document.activeElement)) stow.focus()
      }

      stow.onclick = () => {
        snap.clear()
        panel.hidden = true
        fixture?.suspend()
        slot.focus()
      }
      close.onclick = () => {
        if (!live.delete(key)) return
        snap.clear()
        store.remove(key)
        panel.remove()
        slot.focus()
        fixture?.dispose()
      }
      body.addEventListener("focusin", event => { last = event.target })
      installMove(panel.querySelector("strong"), snap, (left, top) => resize(width, height, left, top))
      installResize(panel, adapter, resize)
      live.set(key, {show, resize, panel})
      try {
        fixture = adapter.mount(body)
        last = fixture.target
      } catch {
        const alert = document.createElement('div')
        alert.role = 'alert'
        alert.textContent = adapter.title + ' unavailable'
        body.replaceChildren(alert)
      }
      resize()
      show()
    }
  }

  window.addEventListener('resize', () => {
    for (const view of live.values()) if (!view.panel.hidden) view.resize()
  })
  return {connect, resize(component, instance, width, height) {
    live.get(JSON.stringify([component, instance]))?.resize(width, height)
  }}
}
