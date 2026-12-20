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
      return data?.version === version && data.windows && typeof data.windows === 'object'
        ? data.windows : {}
    } catch { return {} }
  }
  function write(windows) {
    try { storage.setItem(key, JSON.stringify({version, windows})) } catch {}
  }
  function load(id) {
    const entry = read()[id]
    const free = rect(entry?.free)
    if (!free) return null
    return {edge: edges.includes(entry.edge) ? entry.edge : null, free}
  }
  function save(id, state) {
    const free = rect(state?.free)
    if (!free) return remove(id)
    const windows = read()
    windows[id] = {edge: edges.includes(state.edge) ? state.edge : null, free}
    write(windows)
  }
  function remove(id) {
    const windows = read()
    delete windows[id]
    write(windows)
  }
  return {load, save, remove}
}
