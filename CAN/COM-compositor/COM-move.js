function installMove(title, snap, move) {
  let drag
  title.tabIndex = 0
  title.setAttribute('role', 'group')
  title.title = 'Drag to move or use arrow keys. Shift moves one pixel. Ctrl + arrow snaps. Escape restores.'
  title.setAttribute('aria-label', title.textContent + '. ' + title.title)

  title.onpointerdown = event => {
    if (drag || event.button !== 0) return
    event.preventDefault()
    title.setPointerCapture(event.pointerId)
    drag = {id:event.pointerId, x:event.clientX, y:event.clientY,
      rect:title.closest('section').getBoundingClientRect()}
  }
  title.onpointermove = event => {
    if (drag?.id !== event.pointerId) return
    const {clientX:x, clientY:y} = event
    if (!drag.moving) {
      if (Math.hypot(x - drag.x, y - drag.y) < 3) return
      snap.restore()
      drag.moving = true
      const rect = title.closest('section').getBoundingClientRect()
      drag.original = rect
      drag.dx = Math.min(drag.x - drag.rect.left, title.getBoundingClientRect().right - rect.left)
      drag.dy = drag.y - drag.rect.top
    }
    move(x - drag.dx, y - drag.dy)
    drag.side = snap.hint(x, y)
  }
  title.onpointerup = title.onpointercancel = title.onlostpointercapture = event => {
    if (drag?.id !== event.pointerId) return
    if (event.type === 'pointerup' && drag.side) snap.snap(drag.side, drag.original)
    snap.clear()
    drag = null
  }
  title.onkeydown = event => {
    if (event.key === 'Escape') {
      snap.restore()
      return
    }
    if (event.ctrlKey && event.key.startsWith('Arrow')) {
      event.preventDefault()
      snap.snap(event.key.slice(5))
      return
    }
    const step = event.shiftKey ? 1 : 10
    let {left, top} = title.closest('section').getBoundingClientRect()
    switch (event.key) {
      case 'ArrowLeft': left -= step; break
      case 'ArrowRight': left += step; break
      case 'ArrowUp': top -= step; break
      case 'ArrowDown': top += step; break
      default: return
    }
    event.preventDefault()
    move(left, top)
  }
}
