function installMove(title, move) {
  let drag
  title.tabIndex = 0
  title.setAttribute('role', 'group')
  title.title = 'Drag to move or use arrow keys. Shift moves one pixel.'
  title.setAttribute('aria-label', title.textContent + '. ' + title.title)

  title.onpointerdown = event => {
    if (drag || event.button !== 0) return
    event.preventDefault()
    title.setPointerCapture(event.pointerId)
    const {left, top} = title.closest('section').getBoundingClientRect()
    drag = {id:event.pointerId, dx:event.clientX - left, dy:event.clientY - top}
  }
  title.onpointermove = event => {
    if (drag?.id !== event.pointerId) return
    move(event.clientX - drag.dx, event.clientY - drag.dy)
  }
  title.onpointerup = title.onpointercancel = title.onlostpointercapture = event => {
    if (drag?.id === event.pointerId) drag = null
  }
  title.onkeydown = event => {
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
