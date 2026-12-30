function createProjectShelf(projects) {
  return {
    component: 'projects', instance: 'first', title: 'Tabularium · Projects',
    summary: 'Start, switch, save and export your projects.',
    min: [320, 220], preferred: [460, 420], max: [3840, 2160],
    mount(body) {
      const name = part('input')
      const list = part('ul', {className: 'projects'})
      const note = part('p', {className: 'note', role: 'status'})
      const picker = part('input', {type: 'file', accept: '.json,application/json', hidden: true})
      const create = part('button', {textContent: 'New project', onclick: () => {
        projects.add({name: 'Untitled project'})
        name.focus()
        name.select()
      }})

      function download(content, type, extension) {
        const link = part('a', {
          href: URL.createObjectURL(new Blob([content], {type})),
          download: (projects.current().name.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'project') + extension
        })
        link.click()
        setTimeout(() => URL.revokeObjectURL(link.href), 1000)
        note.textContent = 'Downloaded ' + link.download
      }
      picker.onchange = async () => {
        const [file] = picker.files
        picker.value = ''
        if (!file) return
        try {
          const data = JSON.parse(await file.text())
          if (data?.format !== 'spqr-project') throw Error()
          projects.add(data)
          note.textContent = 'Opened ' + file.name
        } catch {
          note.textContent = file.name + ' is not an SPQR project file.'
        }
      }
      name.oninput = () => projects.update(project => { project.name = name.value })
      function removal(project) {
        const button = part('button', {textContent: 'Delete', ariaLabel: 'Delete ' + project.name})
        button.onclick = () => {
          if (button.dataset.sure) {
            projects.remove(project.id)
            create.focus()
            return
          }
          button.dataset.sure = 'yes'
          button.textContent = button.ariaLabel = 'Delete for good?'
        }
        button.onblur = () => {
          delete button.dataset.sure
          button.textContent = 'Delete'
          button.ariaLabel = 'Delete ' + project.name
        }
        return button
      }
      function draw() {
        const current = projects.current()
        if (name.value !== current.name) name.value = current.name
        list.replaceChildren(...projects.all().map(project => part('li', {},
          part('span', {textContent: project.name || 'Untitled project'}),
          project === current ? part('em', {textContent: 'Open now'})
            : part('button', {textContent: 'Open', ariaLabel: 'Open ' + project.name, onclick: () => {
              projects.open(project.id)
              name.focus()
            }}),
          removal(project))))
      }
      body.append(part('div', {className: 'tool'},
        field('Project name', name),
        part('div', {className: 'bar'},
          part('button', {textContent: 'Export web page', onclick: () => download(pageHtml(projects.current()), 'text/html', '.html')}),
          part('button', {textContent: 'Save project file', onclick: () =>
            download(JSON.stringify({format: 'spqr-project', ...projects.current()}, null, 2), 'application/json', '.spqr.json')}),
          part('button', {textContent: 'Open project file', onclick: () => picker.click()}), create, picker),
        note, list))
      draw()
      const stop = projects.listen(draw)
      return {
        target: name, resize() {}, suspend() {}, resume() {},
        dispose() { stop(); body.replaceChildren() }
      }
    }
  }
}
