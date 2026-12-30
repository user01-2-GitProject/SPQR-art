function createNotes(projects) {
  return {
    component: 'notes', instance: 'first', title: 'Scriptorium · Notes',
    summary: 'Keep ideas and copy beside the page. Saved with the project.',
    min: [280, 180], preferred: [420, 340], max: [3840, 2160],
    mount(body) {
      const area = part('textarea', {className: 'notes', placeholder: 'Write notes for this project…'})
      area.setAttribute('aria-label', 'Project notes')
      area.value = projects.current().notes
      area.oninput = () => projects.update(project => { project.notes = area.value })
      body.append(area)
      const stop = projects.listen(() => {
        const {notes} = projects.current()
        if (area.value !== notes) area.value = notes
      })
      return {
        target: area, resize() {}, suspend() {}, resume() {},
        dispose() { stop(); area.remove() }
      }
    }
  }
}
