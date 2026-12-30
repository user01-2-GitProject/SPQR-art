function playLaunch(launch, ready) {
  const key = 'spqr.launch.played'
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const events = ['pointerdown', 'keydown']
  let timer
  function finish() {
    clearTimeout(timer)
    for (const type of events) removeEventListener(type, finish, true)
    if (reduced) launch.remove()
    else {
      launch.dataset.phase = 'leaving'
      setTimeout(() => launch.remove(), 820)
    }
    ready()
  }
  let played = false
  try {
    played = sessionStorage.getItem(key) === 'yes'
    sessionStorage.setItem(key, 'yes')
  } catch {}
  if (played) {
    launch.remove()
    return ready()
  }
  launch.hidden = false
  for (const type of events) addEventListener(type, finish, true)
  if (!reduced) launch.querySelector('video').play().catch(() => {})
  timer = setTimeout(finish, reduced ? 700 : 2400)
}
