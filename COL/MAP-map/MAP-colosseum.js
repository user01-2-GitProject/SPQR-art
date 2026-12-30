function createColosseum(projects) {
  const centre = [500, 350]
  const rings = {wall: [440, 312], arcade: [408, 284], corridor: [376, 256], cavea: [214, 132], arena: [160, 94]}
  const districts = ['curia', 'mercatus', 'tabularium', 'officina', 'scriptorium']
  const span = Math.PI * 2 / districts.length
  const angle = place => districts.indexOf(place) * span - Math.PI / 2
  const at = (turn, [rx, ry]) => [centre[0] + rx * Math.cos(turn), centre[1] + ry * Math.sin(turn)]
  const spot = point => point.map(value => value.toFixed(1)).join(' ')
  const oval = ([rx, ry], name) => `<ellipse cx="${centre[0]}" cy="${centre[1]}" rx="${rx}" ry="${ry}" class="${name}"/>`
  const passage = [(rings.arcade[0] + rings.corridor[0]) / 2, (rings.arcade[1] + rings.corridor[1]) / 2]

  function wedge(place) {
    const from = angle(place) - span / 2 + 0.015, to = angle(place) + span / 2 - 0.015
    return `M${spot(at(from, rings.corridor))}A${rings.corridor.join(' ')} 0 0 1 ${spot(at(to, rings.corridor))}
      L${spot(at(to, rings.cavea))}A${rings.cavea.join(' ')} 0 0 0 ${spot(at(from, rings.cavea))}Z`
  }
  function home(place) {
    if (place === 'plaza') return [96, 600]
    if (place === 'arena') return [500, 306]
    return at(angle(place), [(rings.corridor[0] + rings.cavea[0]) / 2, (rings.corridor[1] + rings.cavea[1]) / 2 + 6])
  }
  function entrances() {
    return Array.from({length: 80}, (_, index) => {
      const turn = index * Math.PI / 40 - Math.PI / 2
      const principal = index % 20 === 0
      const [x, y] = at(turn, [(rings.wall[0] + rings.arcade[0]) / 2, (rings.wall[1] + rings.arcade[1]) / 2])
      const degrees = Math.atan2(Math.sin(turn) / rings.wall[1], Math.cos(turn) / rings.wall[0]) * 180 / Math.PI + 90
      const size = principal ? 1.5 : 1
      return `<path class="${principal ? 'gate' : 'arch'}" transform="translate(${spot([x, y])}) rotate(${degrees.toFixed(1)}) scale(${size})"
        d="M-6 10V-3A6 6 0 0 1 6-3V10Z"/>`
    }).join('')
  }
  function stairs() {
    return Array.from({length: 40}, (_, index) => {
      const turn = index * Math.PI / 20
      return `<path class="stair" d="M${spot(at(turn, rings.cavea))}L${spot(at(turn, rings.arena))}"/>`
    }).join('')
  }
  function plazaPaving() {
    return Array.from({length: 13}, (_, index) => `<path class="joint" d="M0 ${index * 58}H1000M${index * 83} 0V700"/>`).join('')
  }
  function hypogeum() {
    const [rx, ry] = rings.arena
    const y = centre[1] + 8
    const walls = Array.from({length: 13}, (_, index) => {
      const x = (index - 6) * 24
      return `<path class="vault" d="M${centre[0] + x} ${y}V${(centre[1] + ry * Math.sqrt(1 - (x / rx) ** 2) - 3).toFixed(1)}"/>`
    }).join('')
    return `<path class="pit" d="M${centre[0] - rx} ${y}A${rx} ${ry - 8} 0 0 0 ${centre[0] + rx} ${y}Z"/>${walls}`
  }
  const button = (place, shape, [x, y], label) => `<g class="place" data-place="${place}" role="button" tabindex="0">
    ${shape}<text x="${x}" y="${y}">${label}</text></g>`

  const drawing = `<svg viewBox="0 0 1000 700" role="group" aria-label="Map of the work in this project">
    ${button('plaza', `<rect width="1000" height="700" class="ground"/>${plazaPaving()}`, [96, 562], 'Plaza')}
    <g class="fabric">${oval(rings.wall, 'wall')}${entrances()}${oval(rings.arcade, 'passage')}${oval(rings.corridor, 'inner')}</g>
    ${districts.map(place => {
      const [x, y] = home(place)
      return button(place, `<path d="${wedge(place)}"/>`, [x, y - 16], workPlaces[place].label)
    }).join('')}
    <g class="fabric">${oval(rings.cavea, 'cavea')}${oval([196, 119], 'tier')}${oval([178, 107], 'tier')}${stairs()}</g>
    ${button('arena', oval(rings.arena, 'sand'), [500, 290], 'Arena')}
    ${button('hypogeum', hypogeum(), [500, 384], 'Hypogeum')}
    <g class="lamps"></g><g class="people"></g>
  </svg>`

  return {
    component: 'colosseum', instance: 'first', title: 'Colosseum · Work map',
    summary: 'Watch the project’s work move from the plaza to the arena.',
    min: [320, 260], preferred: [980, 600], max: [3840, 2160],
    mount(body) {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)')
      const map = part('div', {className: 'map', innerHTML: drawing})
      const heading = part('h3', {tabIndex: -1})
      const purpose = part('p', {className: 'note'})
      const input = part('input', {placeholder: 'What needs doing?', required: true})
      input.setAttribute('aria-label', 'New work')
      const form = part('form', {className: 'bar'}, input, part('button', {textContent: 'Add work'}))
      const list = part('ul', {className: 'work'})
      const people = map.querySelector('.people')
      const lamps = map.querySelector('.lamps')
      let selected = 'plaza', seen = new Map(), shown

      const label = place => ({arena: 'Arena', hypogeum: 'Hypogeum'})[place] ?? workPlaces[place].label
      const inPlace = place => projects.current().tasks.filter(task => workPlace(task) === place)

      function act(change) {
        projects.update(change)
        const next = list.querySelector('select, button, input') ?? heading
        next.focus()
      }
      function select(place) {
        selected = place
        draw()
      }
      for (const place of map.querySelectorAll('.place')) {
        place.onclick = () => select(place.dataset.place)
        place.onkeydown = event => {
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          select(place.dataset.place)
        }
      }
      form.onsubmit = event => {
        event.preventDefault()
        const text = input.value.trim()
        if (!text) return
        input.value = ''
        projects.update(({tasks}) => tasks.push({text, done: false, place: 'plaza', blocked: false}))
        input.focus()
      }

      function route(from, to, target) {
        const turnOf = place => place === 'plaza' ? Math.PI * 0.78 : place === 'arena' ? -Math.PI / 2 : angle(place)
        const start = turnOf(from.place)
        const turn = Math.atan2(Math.sin(turnOf(to) - start), Math.cos(turnOf(to) - start))
        const walk = Array.from({length: 7}, (_, step) => at(start + turn * step / 6, passage))
        return [from.point, ...walk, target].map(([x, y]) => ({transform: `translate(${x}px, ${y}px)`}))
      }
      function drawPeople() {
        const next = new Map()
        const places = [...Object.keys(workPlaces), 'arena']
        people.replaceChildren(...places.flatMap(place => {
          const [x, y] = home(place)
          const tasks = inPlace(place)
          return tasks.slice(0, 10).map((task, index) => {
            const row = Math.floor(index / 5)
            const inRow = Math.min(5, tasks.length - row * 5)
            const point = [x + (index % 5 - (inRow - 1) / 2) * 27, y + 16 + row * 33]
            const figure = document.createElementNS('http://www.w3.org/2000/svg', 'g')
            figure.setAttribute('class', task.blocked && !task.done ? 'person blocked' : 'person')
            figure.innerHTML = '<circle cy="-11" r="6"/><path d="M-6-4H6L10 16H-10Z"/>'
            figure.style.transform = `translate(${point[0]}px, ${point[1]}px)`
            const before = seen.get(task)
            if (before && before.place !== place && !reduced.matches)
              figure.animate(route(before, place, point), {duration: 1400, easing: 'ease-in-out'})
            next.set(task, {place, point})
            return figure
          })
        }))
        seen = next
      }
      function controls(task) {
        if (task.done) return [part('button', {textContent: 'Reopen', ariaLabel: 'Reopen ' + task.text,
          onclick: () => act(() => { task.done = false })})]
        const send = part('select', {}, part('option', {value: '', textContent: 'Send to…'}),
          ...Object.entries(workPlaces).filter(([place]) => place !== task.place)
            .map(([value, {label: textContent}]) => part('option', {value, textContent})))
        send.setAttribute('aria-label', 'Send ' + task.text + ' to')
        send.onchange = () => act(() => { task.place = send.value })
        const blocked = part('input', {type: 'checkbox', checked: task.blocked})
        blocked.onchange = () => act(() => { task.blocked = blocked.checked })
        const approve = part('button', {textContent: 'Approve', ariaLabel: 'Approve ' + task.text, disabled: task.blocked,
          onclick: () => act(() => { task.done = true })})
        return [send, part('label', {}, blocked, 'Blocked'), ...(task.place === 'curia' ? [approve] : [])]
      }
      function draw() {
        const project = projects.current()
        if (project !== shown) seen = new Map()
        shown = project
        const checks = pageChecks(project)
        const failing = checks.filter(({passed}) => !passed)
        const ready = project.tasks.length > 0 && project.tasks.every(({done}) => done) && !failing.length
        const arena = ready ? project.name + ' is ready to publish.' : 'Finished work gathers here.'
        for (const place of map.querySelectorAll('.place')) {
          const name = place.dataset.place
          const tasks = name === 'hypogeum' ? [] : inPlace(name)
          const stuck = tasks.filter(task => task.blocked && !task.done).length
          const state = name === 'hypogeum' ? `${failing.length} of ${checks.length} checks need attention`
            : `${tasks.length} ${tasks.length === 1 ? 'piece' : 'pieces'} of work${stuck ? `, ${stuck} blocked` : ''}`
          place.setAttribute('aria-label', `${label(name)}. ${state}`)
          place.setAttribute('aria-pressed', name === selected)
          place.classList.toggle('amber', stuck > 0 || (name === 'hypogeum' && failing.length > 0))
          place.classList.toggle('ready', name === 'arena' && ready)
          if (name !== 'hypogeum') place.querySelector('text').textContent = label(name) + (tasks.length ? ` · ${tasks.length}` : '')
        }
        lamps.innerHTML = checks.map(({passed}, index) =>
          `<circle class="${passed ? 'lit' : 'warning'}" cx="${500 + (index - 2) * 44}" cy="408" r="6"/>`).join('')
        drawPeople()

        heading.textContent = label(selected)
        form.hidden = selected !== 'plaza'
        if (selected === 'hypogeum') {
          purpose.textContent = 'Automatic checks on the page. No agents are connected.'
          list.replaceChildren(...checks.map(({label: textContent, passed}) =>
            part('li', {className: passed ? '' : 'amber'}, part('strong', {textContent}), part('span', {textContent: passed ? 'Passed' : 'Needs attention'}))))
          return
        }
        purpose.textContent = selected === 'arena' ? arena : workPlaces[selected].purpose
        list.replaceChildren(...inPlace(selected).map(task => part('li', {className: task.blocked && !task.done ? 'amber' : ''},
          part('strong', {textContent: task.text}), part('div', {className: 'bar'}, ...controls(task)))))
      }

      body.append(part('div', {className: 'colosseum'}, map,
        part('div', {className: 'ledger'}, heading, purpose, form, list)))
      draw()
      const stop = projects.listen(draw)
      return {
        target: input, resize() {}, suspend() {}, resume() {},
        dispose() { stop(); body.replaceChildren() }
      }
    }
  }
}
