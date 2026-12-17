const draft = {
  component: 'draft', instance: 'first', title: 'Draft',
  min: [310, 180], preferred: [480, 320], max: [800, 600],
  mount(body) {
    const field = document.createElement('textarea')
    field.setAttribute('aria-label', 'Draft text')
    field.placeholder = 'Write a draft…'
    body.append(field)
    return {
      target: field,
      resize({width}) { field.cols = Math.max(1, Math.floor(width / 10)) },
      suspend() { field.disabled = true },
      resume() { field.disabled = false },
      dispose() { field.remove() }
    }
  }
}
