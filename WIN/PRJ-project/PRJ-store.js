function createProjects(report) {
  const key = 'spqr.projects.v1'
  const listeners = new Set()
  const text = value => typeof value === 'string' ? value : ''
  const items = value => Array.isArray(value) ? value.filter(item => item && typeof item === 'object') : []

  function clean(data) {
    return {
      id: text(data.id) || crypto.randomUUID(),
      name: text(data.name) || 'Untitled project',
      style: Object.hasOwn(pageStyles, data.style) ? data.style : 'marble',
      notes: text(data.notes),
      tasks: items(data.tasks).map(task => ({
        text: text(task.text), done: task.done === true, blocked: task.blocked === true,
        place: Object.hasOwn(workPlaces, task.place) ? task.place : 'plaza'
      })),
      blocks: items(data.blocks).filter(block => Object.hasOwn(blockKinds, block.kind)).map(block => ({
        kind: block.kind,
        ...Object.fromEntries(Object.keys(blockKinds[block.kind].fields).map(name => [name, text(block[name])]))
      }))
    }
  }
  function read() {
    let saved
    try { saved = JSON.parse(localStorage.getItem(key)) } catch {}
    const projects = items(saved?.projects).map(clean)
    if (!projects.length) projects.push(clean({name: 'First project'}))
    return {projects, current: projects.some(({id}) => id === saved?.current) ? saved.current : projects[0].id}
  }

  let state = read()
  const current = () => state.projects.find(({id}) => id === state.current)

  function changed() {
    try {
      localStorage.setItem(key, JSON.stringify(state))
      report('')
    } catch {
      report('This browser could not save your last change. Use Save project file in Tabularium to keep a copy.')
    }
    for (const listener of listeners) listener()
  }
  addEventListener('storage', event => {
    if (event.key !== key) return
    state = read()
    for (const listener of listeners) listener()
  })

  return {
    current,
    all: () => state.projects,
    update(change) {
      change(current())
      changed()
    },
    open(id) {
      state.current = id
      changed()
    },
    add(data) {
      const project = clean({...data, id: ''})
      state.projects.push(project)
      state.current = project.id
      changed()
    },
    remove(id) {
      state.projects = state.projects.filter(project => project.id !== id)
      if (!state.projects.length) state.projects.push(clean({name: 'First project'}))
      if (!current()) state.current = state.projects[0].id
      changed()
    },
    listen(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    }
  }
}
