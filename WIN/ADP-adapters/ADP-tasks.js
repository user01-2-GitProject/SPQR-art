function createTasks(projects) {
  return {
    component: 'tasks', instance: 'first', title: 'Agenda · Tasks',
    summary: 'List what is left to do and tick it off.',
    min: [280, 200], preferred: [380, 340], max: [3840, 2160],
    mount(body) {
      const input = part('input', {placeholder: 'What needs doing?', required: true})
      input.setAttribute('aria-label', 'New task')
      const form = part('form', {className: 'bar'}, input, part('button', {textContent: 'Add task'}))
      const count = part('p', {className: 'note', role: 'status'})
      const list = part('ul', {className: 'tasks'})
      form.onsubmit = event => {
        event.preventDefault()
        const text = input.value.trim()
        if (!text) return
        input.value = ''
        projects.update(({tasks}) => tasks.push({text, done: false, place: 'plaza', blocked: false}))
        input.focus()
      }
      function draw() {
        const {tasks} = projects.current()
        const left = tasks.filter(({done}) => !done).length
        count.textContent = tasks.length ? `${left} of ${tasks.length} left` : 'No tasks yet.'
        list.replaceChildren(...tasks.map((task, index) => {
          const box = part('input', {type: 'checkbox', checked: task.done})
          box.onchange = () => {
            projects.update(({tasks: all}) => { all[index].done = box.checked })
            list.children[index].querySelector('input').focus()
          }
          return part('li', {}, part('label', {}, box, part('span', {textContent: task.text})),
            part('small', {textContent: task.done ? '' : workPlaces[task.place].label + (task.blocked ? ', blocked' : '')}),
            part('button', {textContent: 'Remove', ariaLabel: 'Remove ' + task.text, onclick: () => {
              projects.update(({tasks: all}) => all.splice(index, 1))
              input.focus()
            }}))
        }))
      }
      body.append(part('div', {className: 'tool'}, form, count, list))
      draw()
      const stop = projects.listen(draw)
      return {
        target: input, resize() {}, suspend() {}, resume() {},
        dispose() { stop(); body.replaceChildren() }
      }
    }
  }
}
