function installResize(panel, adapter, rowBottom, apply) {
  let drag
  const limit = (value, axis, space) =>
    Math.min(space, adapter.max[axis], Math.max(adapter.min[axis], value))

  for (const side of ['n','s','e','w','ne','nw','sw','se']) {
    const handle = document.createElement(side === 'se' ? 'button' : 'span')
    handle.className = 'resize ' + side
    handle.style.cursor = side + '-resize'
    panel.append(handle)

    function adjust(rect, dx, dy) {
      const west = side.includes('w')
      const north = side.includes('n')
      const width = limit(rect.width + (west ? -dx : side.includes('e') ? dx : 0),
        0, west ? rect.right : innerWidth - rect.left)
      const height = limit(rect.height + (north ? -dy : side.includes('s') ? dy : 0),
        1, north ? rect.bottom - Math.min(rowBottom(), rect.top) : innerHeight - rect.top)
      apply(width, height, west ? rect.right - width : rect.left,
        north ? rect.bottom - height : rect.top)
    }

    handle.onpointerdown = e => {
      if (drag || e.button !== 0) return
      e.preventDefault()
      handle.setPointerCapture(e.pointerId)
      drag = {id:e.pointerId, x:e.clientX, y:e.clientY, rect:panel.getBoundingClientRect()}
    }
    handle.onpointermove = e => {
      if (drag?.id === e.pointerId && handle.hasPointerCapture(e.pointerId))
        adjust(drag.rect, e.clientX - drag.x, e.clientY - drag.y)
    }
    handle.onlostpointercapture = handle.onpointercancel = handle.onpointerup = e => {
      if (drag?.id === e.pointerId) drag = null
    }

    if (side === 'se') {
      handle.title = 'Resize window with arrow keys or drag any edge'
      handle.setAttribute('aria-label', handle.title)
      handle.onclick = () => handle.focus()
      handle.onkeydown = e => {
        const step = e.shiftKey ? 1 : 10
        const delta = {ArrowLeft:[-step,0], ArrowRight:[step,0],
          ArrowUp:[0,-step], ArrowDown:[0,step]}[e.key]
        if (!delta) return
        e.preventDefault()
        adjust(panel.getBoundingClientRect(), ...delta)
      }
    }
  }
}
