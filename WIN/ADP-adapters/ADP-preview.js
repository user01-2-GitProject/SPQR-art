function createPreview(projects) {
  const widths = {Full: '100%', Tablet: '768px', Phone: '375px'}
  return {
    component: 'preview', instance: 'first', title: 'Speculum · Preview',
    summary: 'See your work so far, exactly as visitors will.',
    min: [300, 200], preferred: [600, 560], max: [3840, 2160],
    mount(body) {
      const frame = part('iframe', {title: 'Page preview', className: 'page'})
      frame.setAttribute('sandbox', 'allow-same-origin allow-popups allow-popups-to-escape-sandbox')
      const empty = part('p', {className: 'note', textContent: 'Nothing to show yet. Add a block in Officina and it appears here.'})
      const sizes = Object.entries(widths).map(([textContent, width]) => part('button', {textContent, onclick: event => {
        frame.style.width = width
        for (const button of sizes) button.ariaPressed = String(button === event.currentTarget)
      }}))
      sizes.forEach((button, index) => { button.ariaPressed = String(index === 0) })
      const whole = part('button', {textContent: 'Open in a new tab', onclick: () => {
        const address = URL.createObjectURL(new Blob([pageHtml(projects.current())], {type: 'text/html'}))
        open(address, '_blank', 'noopener')
        setTimeout(() => URL.revokeObjectURL(address), 60000)
      }})
      let paused = false, timer, shown, scroll = 0
      function draw() {
        clearTimeout(timer)
        if (paused) return
        const blank = !projects.current().blocks.length
        empty.hidden = !blank
        frame.hidden = whole.disabled = blank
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
      body.append(part('div', {className: 'preview'},
        part('div', {className: 'bar', role: 'group', ariaLabel: 'Preview size'}, ...sizes, whole),
        empty, part('div', {className: 'stage'}, frame)))
      draw()
      const stop = projects.listen(() => { clearTimeout(timer); timer = setTimeout(draw, 120) })
      return {
        target: sizes[0], resize() {},
        suspend() { paused = true },
        resume() { paused = false; draw() },
        dispose() { stop(); clearTimeout(timer); body.replaceChildren() }
      }
    }
  }
}
