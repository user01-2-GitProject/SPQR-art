function createBuilder(projects) {
  return {
    component: 'builder', instance: 'first', title: 'Officina · Builder',
    summary: 'Build a web page from blocks. No code needed.',
    min: [320, 220], preferred: [520, 560], max: [3840, 2160],
    mount(body) {
      const list = part('ol', {className: 'blocks'})
      const note = part('p', {className: 'note', role: 'status'})
      const undo = part('button', {textContent: 'Undo remove', hidden: true})
      const style = part('select', {}, ...Object.entries(pageStyles).map(([value, {label}]) =>
        part('option', {value, textContent: label})))
      const adders = Object.entries(blockKinds).map(([kind, {label}]) =>
        part('button', {textContent: '+ ' + label, onclick: () => add(kind)}))
      let removed, shown

      function edit(change) {
        projects.update(change)
      }
      function add(kind) {
        edit(({blocks}) => blocks.push({kind, ...blockKinds[kind].fields}))
        draw()
        const row = list.lastElementChild
        row.scrollIntoView({block: 'nearest'})
        const control = row.querySelector('input, textarea') ?? row.querySelector('button:not(:disabled)')
        control.focus()
        if (control.type !== 'file') control.select?.()
      }
      function move(index, offset) {
        edit(({blocks}) => blocks.splice(index + offset, 0, ...blocks.splice(index, 1)))
        draw()
        const buttons = list.children[index + offset].querySelectorAll('.order button')
        const wanted = buttons[offset < 0 ? 0 : 1]
        const target = wanted.disabled ? buttons[offset < 0 ? 1 : 0] : wanted
        target.focus()
      }
      function remove(index) {
        const block = projects.current().blocks[index]
        edit(({blocks}) => blocks.splice(index, 1))
        draw()
        removed = {index, block}
        undo.hidden = false
        undo.focus()
      }
      undo.onclick = () => {
        const {index, block} = removed
        edit(({blocks}) => blocks.splice(index, 0, block))
        draw()
        list.children[index].querySelector('.order button:last-child').focus()
      }
      style.onchange = () => edit(project => { project.style = style.value })

      async function useImage(file, block, input) {
        try {
          const bitmap = await createImageBitmap(file)
          const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height))
          const sheet = part('canvas', {width: Math.round(bitmap.width * scale), height: Math.round(bitmap.height * scale)})
          sheet.getContext('2d').drawImage(bitmap, 0, 0, sheet.width, sheet.height)
          const data = sheet.toDataURL('image/webp', 0.82)
          edit(() => { block.source = data })
          input.value = ''
          input.placeholder = 'Picture added from ' + file.name
          note.textContent = ''
        } catch {
          note.textContent = file.name + ' is not a picture this browser can open.'
        }
      }
      function controls(block) {
        const bind = (control, name) => {
          control.value = block[name]
          control.oninput = () => edit(() => { block[name] = control.value })
          return control
        }
        if (block.kind === 'heading') return [field('Heading', bind(part('input'), 'text'))]
        if (block.kind === 'text') return [field('Text', bind(part('textarea', {rows: 3}), 'text'))]
        if (block.kind === 'list') return [field('One point per line', bind(part('textarea', {rows: 3}), 'text'))]
        if (block.kind === 'button') {
          const link = bind(part('input', {placeholder: 'example.com'}), 'link')
          const hint = part('small', {role: 'status'})
          const check = () => {
            hint.textContent = link.value.trim() && !webAddress(link.value) ? 'Enter a web address such as example.com.' : ''
          }
          link.addEventListener('input', check)
          check()
          return [field('Label', bind(part('input'), 'text')), field('Opens', link), hint]
        }
        if (block.kind === 'image') {
          const address = part('input', {placeholder: 'example.com/picture.jpg'})
          if (block.source.startsWith('data:')) address.placeholder = 'Picture added from this computer'
          else address.value = block.source
          address.oninput = () => edit(() => { block.source = address.value })
          const file = part('input', {type: 'file', accept: 'image/*'})
          file.onchange = () => { if (file.files[0]) useImage(file.files[0], block, address) }
          return [field('Picture from this computer', file), field('Or a web address', address),
            field('Description for people who cannot see it', bind(part('input'), 'description'))]
        }
        return []
      }
      function draw() {
        shown = projects.current()
        const {blocks, style: chosen} = shown
        removed = undefined
        undo.hidden = true
        style.value = chosen
        note.textContent = blocks.length ? '' : 'This page is empty. Add a block above to begin.'
        list.replaceChildren(...blocks.map((block, index) => {
          const {label} = blockKinds[block.kind]
          const name = `${label} ${index + 1}`
          return part('li', {},
            part('div', {className: 'order'},
              part('strong', {textContent: label}),
              part('button', {textContent: '↑', ariaLabel: 'Move up ' + name, disabled: index === 0, onclick: () => move(index, -1)}),
              part('button', {textContent: '↓', ariaLabel: 'Move down ' + name, disabled: index === blocks.length - 1, onclick: () => move(index, 1)}),
              part('button', {textContent: 'Remove', ariaLabel: 'Remove ' + name, onclick: () => remove(index)})),
            ...controls(block))
        }))
      }
      body.append(part('div', {className: 'tool'},
        part('div', {className: 'bar'}, ...adders),
        part('div', {className: 'bar'}, field('Page style', style), undo),
        note, list))
      draw()
      const stop = projects.listen(() => { if (projects.current() !== shown) draw() })
      return {
        target: adders[0], resize() {}, suspend() {}, resume() {},
        dispose() { stop(); body.replaceChildren() }
      }
    }
  }
}
