// Root host: fills the viewport (SUR-surface.css) and reports each size change.
function createSurface(host, report) {
  host.dataset.surface = ''
  const observer = new ResizeObserver(() => report(host.clientWidth, host.clientHeight))
  observer.observe(host)
  return {destroy() { observer.disconnect() }}
}
