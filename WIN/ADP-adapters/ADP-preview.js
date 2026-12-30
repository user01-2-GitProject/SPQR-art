function createPreview(projects) {
  return {
    component: 'preview', instance: 'first', title: 'Speculum · Preview',
    summary: 'See the page exactly as visitors will, while you build it.',
    min: [300, 200], preferred: [600, 560], max: [3840, 2160],
    mount(body) {
      const frame = part('iframe', {title: 'Page preview', className: 'page'})
      frame.setAttribute('sandbox', 'allow-same-origin allow-popups allow-popups-to-escape-sandbox')
      let paused = false, timer, shown, scroll = 0
      function draw() {
        clearTimeout(timer)
        if (paused) return
        const html = pageHtml(projects.current())
        if (html === shown) return
        scroll = frame.contentWindow.scrollY
        frame.srcdoc = shown = html
      }
      frame.onload = () => {
        frame.contentWindow.scrollTo(0, scroll)
        frame.contentDocument.addEventListener('pointerdown', () =>
          frame.dispatchEvent(new FocusEvent('focusin', {bubbles: true})))
      }
      body.append(frame)
      draw()
      const stop = projects.listen(() => { clearTimeout(timer); timer = setTimeout(draw, 120) })
      return {
        target: frame, resize() {},
        suspend() { paused = true },
        resume() { paused = false; draw() },
        dispose() { stop(); clearTimeout(timer); frame.remove() }
      }
    }
  }
}
