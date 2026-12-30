// Window geometry only. Fixture content stays in memory for one mounted instance.
function createLayoutStore(storage, key) {
  const version = 1
  const edges = ['Left', 'Right', 'Up', 'Down']
  const rect = v => v && ['left', 'top', 'width', 'height'].every(k => Number.isFinite(v[k])) &&
    v.width > 0 && v.height > 0
    ? {left: v.left, top: v.top, width: v.width, height: v.height} : null
  function read() {
    try {
      const data = JSON.parse(storage.getItem(key))
      if (data?.version === version) return {
        windows: data.windows && typeof data.windows === 'object' ? data.windows : {},
        open: Array.isArray(data.open) ? data.open.filter(id => typeof id === 'string') : []
      }
    } catch {}
    return {windows: {}, open: []}
  }
  function write(layout) {
    try { storage.setItem(key, JSON.stringify({version, ...layout})) } catch {}
  }
  function load(id) {
    const entry = read().windows[id]
    const free = rect(entry?.free)
    if (!free) return null
    return {edge: edges.includes(entry.edge) ? entry.edge : null, free}
  }
  function save(id, state) {
    const free = rect(state?.free)
    if (!free) return remove(id)
    const layout = read()
    layout.windows[id] = {edge: edges.includes(state.edge) ? state.edge : null, free}
    write(layout)
  }
  function remove(id) {
    const layout = read()
    delete layout.windows[id]
    write(layout)
  }
  function loadOpen() {
    return read().open
  }
  function saveOpen(open) {
    write({...read(), open})
  }
  return {load, save, remove, loadOpen, saveOpen}
}
