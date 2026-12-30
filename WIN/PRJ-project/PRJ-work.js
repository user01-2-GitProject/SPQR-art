const workPlaces = {
  plaza: {label: 'Plaza', purpose: 'New work arrives here.'},
  scriptorium: {label: 'Scriptorium', purpose: 'Writing and research.'},
  officina: {label: 'Officina', purpose: 'Pictures, layout and making.'},
  tabularium: {label: 'Tabularium', purpose: 'Records, figures and publishing notes.'},
  mercatus: {label: 'Mercatus', purpose: 'Audience, partners and community.'},
  curia: {label: 'Curia', purpose: 'Your review. Approved work enters the arena.'}
}

function workPlace(task) {
  return task.done ? 'arena' : task.place
}

function pageChecks({blocks}) {
  const every = (kind, test) => blocks.filter(block => block.kind === kind).every(test)
  return [
    {label: 'The page has a heading', passed: blocks.some(block => block.kind === 'heading' && block.text.trim())},
    {label: 'No text block is blank', passed: ['heading', 'text', 'list', 'button'].every(kind => every(kind, ({text}) => text.trim()))},
    {label: 'Every button opens an address', passed: every('button', ({link}) => webAddress(link))},
    {label: 'Every image has a picture', passed: every('image', ({source}) => imageAddress(source))},
    {label: 'Every image is described', passed: every('image', ({description}) => description.trim())}
  ]
}
