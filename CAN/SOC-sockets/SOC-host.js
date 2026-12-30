function createCanvas(root, motion) {
  const live = new Map()
  const slots = new Map()
  const store = createLayoutStore((() => { try { return localStorage } catch { return null } })(), 'spqr.canvas.layout.v1')
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value))

  const identity = (component, instance) => JSON.stringify([component, instance])

  function visible() {
    return Array.from(live).filter(([, view]) => !view.panel.hidden)
      .sort(([, a], [, b]) => a.panel.style.zIndex - b.panel.style.zIndex)
  }
  function remember() {
    store.saveOpen(visible().map(([key]) => key))
  }

  function connect(slot, adapter) {
    const key = identity(adapter.component, adapter.instance)
    const rowBottom = () => slot.parentElement.getBoundingClientRect().bottom
    slots.set(key, slot)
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
      const raise = installStacking(panel, live, remember)
      let fixture, last
      let [width, height] = adapter.preferred
      let x = (innerWidth - width) / 2
      let y = 56

      function applyBounds(w = width, h = height, left = x, top = y, persist = false) {
        width = clamp(w, adapter.min[0], Math.min(innerWidth, adapter.max[0]))
        height = clamp(h, adapter.min[1], Math.min(innerHeight, adapter.max[1]))
        x = clamp(left, 0, innerWidth - width)
        const lowest = innerHeight - height
        y = clamp(top, Math.min(rowBottom(), lowest), lowest)
        Object.assign(panel.style, {
          left: x + 'px', top: y + 'px', width: width + 'px', height: height + 'px'
        })
        fixture?.resize({x, y, width, height})
        if (!persist) return
        const {edge, free} = snap.state()
        store.save(key, edge && free ? {edge, free} : {edge: null, free: {left: x, top: y, width, height}})
      }

      const snap = createSnap(panel, adapter, rowBottom, applyBounds)
      const saved = store.load(key)
      if (saved) snap.restoreSaved(saved)
      const resize = snap.resize
      function show() {
        if (panel.hidden) {
          panel.hidden = false
          resize()
          fixture?.resume()
          slot.dataset.state = 'open'
          motion?.summon(panel, slot)
        }
        raise()
        if (body.contains(last)) last.focus()
        if (!body.contains(document.activeElement)) stow.focus()
      }

      stow.onclick = () => {
        snap.clear()
        motion?.stow(panel, slot)
        panel.hidden = true
        slot.dataset.state = 'stowed'
        fixture?.suspend()
        slot.focus()
        remember()
      }
      close.onclick = () => {
        if (!live.delete(key)) return
        snap.clear()
        store.remove(key)
        panel.remove()
        delete slot.dataset.state
        slot.focus()
        remember()
        fixture?.dispose()
      }
      body.addEventListener("focusin", event => { last = event.target })
      installMove(panel.querySelector("strong"), snap, (left, top) => resize(width, height, left, top))
      installResize(panel, adapter, rowBottom, resize)
      for (const type of ['pointerdown', 'keydown'])
        panel.addEventListener(type, () => motion?.settle(panel), true)
      live.set(key, {show, resize, rowBottom, panel, stow: () => stow.click(), close: () => close.click()})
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
      slot.dataset.state = 'open'
      motion?.summon(panel, slot)
      show()
    }
  }

  function viewport() {
    for (const view of live.values()) if (!view.panel.hidden) view.resize()
  }
  function disconnect(component, instance) {
    const key = identity(component, instance)
    live.get(key)?.close()
    slots.get(key).onclick = null
    slots.delete(key)
  }
  function reopen() {
    for (const key of store.loadOpen()) slots.get(key)?.click()
  }
  function arrange(layout) {
    const views = visible().map(([, view]) => view)
    if (!views.length) return
    const top = views[0].rowBottom()
    layout(views.length, innerWidth, innerHeight - top)
      .forEach(({width, height, left, top: offset}, index) => {
        motion?.settle(views[index].panel)
        views[index].resize(width, height, left, top + offset)
      })
  }
  function stowAll() {
    for (const [, view] of visible()) view.stow()
  }
  return {connect, disconnect, reopen, arrange, stowAll, viewport, resize(component, instance, width, height) {
    live.get(identity(component, instance))?.resize(width, height)
  }}
}
