// Keep DOM order stable for Tab, text selection and pointer capture.
function installStacking(panel, live, raised) {
  function raise() {
    if (panel.hidden) return
    const others = Array.from(live.values(), view => view.panel)
      .filter(other => other !== panel && !other.hidden)
      .sort((a, b) => a.style.zIndex - b.style.zIndex)
    others.forEach((other, index) => { other.style.zIndex = index + 1 })
    panel.style.zIndex = others.length + 1
    raised()
  }

  panel.addEventListener('pointerdown', event => {
    if (event.button !== 0) return
    raise()
    // Grips suppress the browser's default focus during a drag.
    if (event.target.matches('header strong, .resize')) {
      panel.querySelector('header strong').focus({preventScroll:true})
    }
  }, true)
  panel.addEventListener('focusin', raise)
  return raise
}
