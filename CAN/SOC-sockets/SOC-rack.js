function createRack(row, menu, canvas, adapters) {
  const key = 'spqr.canvas.tools.v1'
  const slots = new Map()

  function chosen() {
    try {
      const saved = JSON.parse(localStorage.getItem(key))
      return Array.isArray(saved) ? saved : []
    } catch { return [] }
  }
  function save() {
    try { localStorage.setItem(key, JSON.stringify([...slots.keys()])) } catch {}
  }
  function install(adapter) {
    const slot = document.createElement('button')
    slot.textContent = adapter.title
    slots.set(adapter.component, slot)
    canvas.connect(slot, adapter)
    row.replaceChildren(...adapters.map(({component}) => slots.get(component)).filter(Boolean))
  }
  function uninstall(adapter) {
    canvas.disconnect(adapter.component, adapter.instance)
    slots.get(adapter.component).remove()
    slots.delete(adapter.component)
  }

  const saved = chosen()
  for (const adapter of adapters) {
    const label = document.createElement('label')
    const box = document.createElement('input')
    const name = document.createElement('strong')
    const summary = document.createElement('span')
    box.type = 'checkbox'
    box.checked = saved.includes(adapter.component)
    name.textContent = adapter.title
    summary.textContent = adapter.summary
    label.append(box, name, summary)
    menu.append(label)
    if (box.checked) install(adapter)
    box.onchange = () => {
      if (box.checked) install(adapter)
      else uninstall(adapter)
      save()
      box.focus()
    }
  }
}
