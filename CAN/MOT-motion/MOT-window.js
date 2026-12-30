function createMotion() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const timing = {duration: 220, easing: 'cubic-bezier(.2, .8, .2, 1)'}
  const ghosts = new Map()
  const travel = (from, to) => `translate(${from.left - to.left}px, ${from.top - to.top}px)
    scale(${from.width / to.width}, ${from.height / to.height})`

  function settle(panel) {
    for (const animation of panel.getAnimations()) animation.cancel()
  }
  function dismiss(panel) {
    ghosts.get(panel)?.remove()
    ghosts.delete(panel)
  }
  function summon(panel, slot) {
    const from = (ghosts.get(panel) ?? slot).getBoundingClientRect()
    dismiss(panel)
    settle(panel)
    if (reduced.matches) return
    const to = panel.getBoundingClientRect()
    panel.animate([
      {transformOrigin: '0 0', transform: travel(from, to), opacity: 0.2},
      {transformOrigin: '0 0', transform: 'none', opacity: 1}
    ], timing)
  }
  function stow(panel, slot) {
    const from = panel.getBoundingClientRect()
    dismiss(panel)
    settle(panel)
    if (reduced.matches) return
    const ghost = document.createElement('div')
    ghost.className = 'window-ghost'
    ghost.setAttribute('aria-hidden', 'true')
    Object.assign(ghost.style, {
      left: from.left + 'px', top: from.top + 'px', width: from.width + 'px', height: from.height + 'px'
    })
    document.body.append(ghost)
    ghosts.set(panel, ghost)
    ghost.animate([
      {transformOrigin: '0 0', transform: 'none', opacity: 1},
      {transformOrigin: '0 0', transform: travel(slot.getBoundingClientRect(), from), opacity: 0.2}
    ], timing).onfinish = () => { if (ghosts.get(panel) === ghost) dismiss(panel) }
  }
  return {summon, stow, settle}
}
