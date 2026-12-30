function createSnap(panel, adapter, slot, apply) {
  let edge, saved, preview
  function bounds(side) {
    const horizontal = side === 'Left' || side === 'Right'
    const top = Math.min(slot.parentElement.getBoundingClientRect().bottom,
      Math.max(0, innerHeight - adapter.min[1]))
    const available = innerHeight - top
    const fit = (target, axis, space) =>
      Math.min(space, adapter.max[axis], Math.max(adapter.min[axis], Math.floor(target)))
    const w = fit(horizontal ? innerWidth / 2 : innerWidth, 0, innerWidth)
    const h = fit(horizontal ? available : available / 2, 1, available)
    const x = horizontal ? (side === 'Left' ? 0 : innerWidth - w) : (innerWidth - w) / 2
    return [w, h, x, side === 'Down' ? innerHeight - h : top]
  }
  function snap(side, original = panel.getBoundingClientRect()) {
    saved ??= {left: original.left, top: original.top, width: original.width, height: original.height}
    edge = side
    apply(...bounds(side), true)
  }
  function state() {
    return {edge: edge ?? null, free: saved ?? null}
  }
  function restoreSaved({edge: side, free: rect}) {
    free()
    if (!side) return apply(rect.width, rect.height, rect.left, rect.top, false)
    edge = side
    saved = rect
    apply(...bounds(side), false)
  }
  function free() {
    edge = saved = undefined
  }
  function restore() {
    if (!edge) return
    const {width, height, left, top} = saved
    free()
    apply(width, height, left, top, true)
  }
  function clear() {
    preview?.remove()
    preview = undefined
  }
  function hint(x, y) {
    const side = x <= 16 ? 'Left' : x >= innerWidth - 16 ? 'Right'
      : y <= 16 ? 'Up' : y >= innerHeight - 16 ? 'Down' : null
    if (!side) return clear()
    if (!preview) {
      preview = document.createElement('div')
      preview.className = 'snap-preview'
      document.body.append(preview)
    }
    const [w,h,left,top] = bounds(side)
    Object.assign(preview.style, {width:w+'px', height:h+'px', left:left+'px', top:top+'px'})
    return side
  }
  return {snap, restore, hint, clear, state, restoreSaved,
    resize(...args) {
      if (!args.length && edge) return apply(...bounds(edge))
      if (args.length) { free(); return apply(...args, true) }
      apply()
    }
  }
}
