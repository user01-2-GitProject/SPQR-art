const counter = {
  component: 'counter', instance: 'first', title: 'Counter',
  min: [280, 180], preferred: [340, 220], max: [520, 400],
  mount(body) {
    let count = 0
    body.innerHTML = `<div class="counter">
      <output aria-label="Count">0</output>
      <button aria-label="Decrease">−</button>
      <button>Reset</button>
      <button aria-label="Increase">+</button>
    </div>`
    const output = body.querySelector('output')
    const buttons = body.querySelectorAll('button')
    const [minus, reset, plus] = buttons
    const update = value => { count = value; output.value = String(count) }
    minus.onclick = () => update(count - 1)
    reset.onclick = () => update(0)
    plus.onclick = () => update(count + 1)
    return {
      target: plus,
      resize({height}) { output.style.fontSize = Math.min(64, height / 5) + 'px' },
      suspend() { buttons.forEach(button => button.disabled = true) },
      resume() { buttons.forEach(button => button.disabled = false) },
      dispose() { body.replaceChildren() }
    }
  }
}
