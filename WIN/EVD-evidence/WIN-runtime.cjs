const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const { pathToFileURL } = require('node:url')

const titles = {
  builder: 'Officina · Builder', preview: 'Speculum · Preview', notes: 'Scriptorium · Notes',
  tasks: 'Agenda · Tasks', projects: 'Tabularium · Projects', colosseum: 'Colosseum · Work map'
}
const picture = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64')

async function run(browser) {
  const context = await browser.newContext({viewport: {width: 1440, height: 900}})
  const page = await context.newPage()
  page.setDefaultTimeout(4000)
  const errors = []
  page.on('pageerror', e => errors.push(e))
  await page.goto(pathToFileURL(__dirname + '/../WIN-workspace.html').href)

  const slot = name => page.locator('nav').getByRole('button', {name: titles[name], exact: true})
  const panel = name => page.locator(`section[aria-label="${titles[name]}"]`)
  const tile = page.getByRole('button', {name: 'Tile'})
  const stowAll = page.getByRole('button', {name: 'Stow all'})
  const settled = () => page.waitForFunction(() => !document.getAnimations().some(a => a.playState === 'running'))
  const shot = async name => {
    if (process.env.SHOTS) { await settled(); await page.screenshot({path: `${process.env.SHOTS}/${name}.png`}) }
  }
  const front = async name => assert.equal(await page.evaluate(() =>
    [...document.querySelectorAll('section:not([hidden])')]
      .sort((a, b) => b.style.zIndex - a.style.zIndex)[0].ariaLabel), titles[name])
  async function choose(...names) {
    await page.getByRole('button', {name: 'Choose tools'}).click()
    for (const name of names) await page.locator('#rack label', {hasText: titles[name]}).click()
    await page.keyboard.press('Escape')
  }
  async function drag(x, y, toX, toY) {
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(toX, toY, {steps: 8})
    await page.mouse.up()
  }

  const launch = page.locator('.launch')
  assert(await launch.isVisible())
  await page.waitForFunction(() => document.querySelector('.launch video').currentTime > 0.3)
  if (process.env.SHOTS) { await page.waitForTimeout(700); await page.screenshot({path: process.env.SHOTS + '/0-launch.png'}) }
  await launch.waitFor({state: 'detached', timeout: 6000})
  assert.equal(await page.locator('nav button').count(), 0)
  assert.equal(await page.locator('section').count(), 0)
  assert(await tile.isHidden())
  assert(await page.evaluate(() => new Promise(done => {
    const image = new Image()
    image.onload = () => done(image.naturalWidth > 0)
    image.onerror = () => done(false)
    image.src = getComputedStyle(document.querySelector('.scene')).backgroundImage.match(/url\("(.+)"\)/)[1]
  })))
  await shot('1-empty')

  await choose('tasks', 'preview', 'builder', 'projects', 'notes', 'colosseum')
  assert.deepEqual(await page.locator('nav button').allInnerTexts(), Object.values(titles))
  for (const name of Object.keys(titles)) await slot(name).click()
  await settled()
  assert.equal(await page.locator('section:visible').count(), 6)

  for (const [name] of Object.entries(titles)) {
    await slot(name).click()
    await front(name)
    const title = panel(name).locator('header strong')
    const before = await panel(name).boundingBox()
    const grab = await title.boundingBox()
    await drag(grab.x + 30, grab.y + 18, grab.x - 50, grab.y + 78)
    const moved = await panel(name).boundingBox()
    assert.deepEqual([moved.x, moved.y], [before.x - 80, before.y + 60], name + ' moves')
    await drag(moved.x + moved.width - 5, moved.y + moved.height - 5, moved.x + moved.width + 55, moved.y + moved.height + 35)
    const sized = await panel(name).boundingBox()
    assert.deepEqual([sized.width, sized.height], [moved.width + 60, moved.height + 40], name + ' resizes')
    const again = await title.boundingBox()
    await drag(again.x + 30, again.y + 18, 4, 500)
    const row = await page.locator('nav').boundingBox()
    const snapped = await panel(name).boundingBox()
    assert.deepEqual([snapped.x, Math.round(snapped.y), snapped.width], [0, Math.round(row.y + row.height), 720], name + ' snaps')
    await title.press('Escape')
    assert.deepEqual(await panel(name).boundingBox(), sized, name + ' releases')
    await panel(name).getByRole('button', {name: 'Stow'}).click()
    assert(await panel(name).isHidden())
    await slot(name).click()
    await settled()
    assert.deepEqual(await panel(name).boundingBox(), sized, name + ' restores')
  }

  await tile.click()
  const boxes = await page.locator('section').evaluateAll(all => all.map(e => e.getBoundingClientRect().toJSON()))
  boxes.forEach((a, i) => boxes.slice(i + 1).forEach(b => assert(
    a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top, 'tiles overlap')))
  await page.getByRole('button', {name: 'Stagger'}).click()
  assert.equal(new Set(await page.locator('section').evaluateAll(all => all.map(e => e.style.left))).size, 6)
  await shot('2-stagger')
  await tile.click()

  const builder = panel('builder')
  const view = panel('preview').frameLocator('iframe')
  await panel('preview').getByText('Nothing to show yet').waitFor()
  assert(await panel('preview').getByRole('button', {name: 'Open in a new tab'}).isDisabled())
  const add = kind => builder.getByRole('button', {name: '+ ' + kind}).click()
  await add('Heading')
  await page.keyboard.type('Ave <b>Roma</b>')
  await view.getByRole('heading', {name: 'Ave <b>Roma</b>', level: 1}).waitFor()
  await add('Text')
  await page.keyboard.type('Bread and circuses')
  await view.getByText('Bread and circuses').waitFor()
  await add('Button')
  const link = builder.getByLabel('Opens')
  await link.fill('javascript:alert(1)')
  await builder.getByText('Enter a web address').waitFor()
  await view.getByText('Learn more').waitFor()
  assert.equal(await view.getByText('Learn more').getAttribute('href'), null)
  await link.fill('example.com')
  await view.locator('a[href="https://example.com"]').waitFor()
  await add('List')
  await add('Divider')
  await add('Image')
  await builder.locator('input[type=file]').setInputFiles({name: 'bad.png', mimeType: 'image/png', buffer: Buffer.from('no')})
  await builder.getByText('bad.png is not a picture').waitFor()
  await builder.locator('input[type=file]').setInputFiles({name: 'dot.png', mimeType: 'image/png', buffer: picture})
  await view.locator('img[src^="data:image/webp"]').waitFor()
  await builder.getByRole('button', {name: 'Move up Text 2'}).click()
  await view.locator('main > p:first-child', {hasText: 'Bread'}).waitFor()
  await builder.getByRole('button', {name: 'Remove Divider 5'}).click()
  assert.equal(await builder.locator('.blocks li').count(), 5)
  await page.keyboard.press('Enter')
  assert.equal(await builder.locator('.blocks li').nth(4).locator('strong').innerText(), 'Divider')
  await builder.getByLabel('Page style').selectOption('olive')
  await view.locator('body').evaluate(async e => {
    while (getComputedStyle(e.ownerDocument.body).backgroundColor !== 'rgb(236, 237, 220)') await new Promise(r => setTimeout(r, 20))
  }).catch(() => {})
  assert.equal(await view.locator('body').evaluate(e => getComputedStyle(e).backgroundColor), 'rgb(236, 237, 220)')

  await panel('preview').getByRole('button', {name: 'Phone'}).click()
  assert.equal(await panel('preview').locator('iframe').evaluate(e => e.clientWidth), 375)
  const [whole] = await Promise.all([context.waitForEvent('page'),
    panel('preview').getByRole('button', {name: 'Open in a new tab'}).click()])
  await whole.getByText('Bread and circuses').waitFor()
  await whole.close()
  await panel('notes').locator('textarea').fill('Ask the Senate')
  await panel('preview').locator('iframe').click()
  await front('preview')
  await panel('tasks').getByLabel('New task').fill('Lay the road')
  await page.keyboard.press('Enter')
  await panel('tasks').getByLabel('New task').fill('Open the baths')
  await page.keyboard.press('Enter')
  await panel('tasks').getByLabel('Lay the road', {exact: true}).check()
  await panel('tasks').getByText('1 of 2 left').waitFor()

  const shelf = panel('projects')
  await shelf.getByLabel('Project name').fill('Via Appia')
  const [exported] = await Promise.all([page.waitForEvent('download'), shelf.getByRole('button', {name: 'Export web page'}).click()])
  assert.equal(exported.suggestedFilename(), 'Via-Appia.html')
  const html = fs.readFileSync(await exported.path(), 'utf8')
  assert(html.includes('Ave &#60;b&#62;Roma') && html.includes('<title>Via Appia</title>'))
  const [saved] = await Promise.all([page.waitForEvent('download'), shelf.getByRole('button', {name: 'Save project file'}).click()])
  const file = fs.readFileSync(await saved.path())
  await shot('3-working')

  await shelf.getByRole('button', {name: 'New project'}).click()
  assert.equal(await builder.locator('.blocks li').count(), 0)
  assert.equal(await panel('notes').locator('textarea').inputValue(), '')
  await shelf.getByRole('button', {name: 'Open Via Appia'}).click()
  assert.equal(await builder.locator('.blocks li').count(), 6)
  assert.equal(await panel('notes').locator('textarea').inputValue(), 'Ask the Senate')
  await shelf.locator('input[type=file]').setInputFiles({name: 'wrong.json', mimeType: 'application/json', buffer: Buffer.from('{}')})
  await shelf.getByText('wrong.json is not an SPQR project file').waitFor()
  await shelf.locator('input[type=file]').setInputFiles({name: 'copy.json', mimeType: 'application/json', buffer: file})
  await shelf.getByText('Opened copy.json').waitFor()
  assert.equal(await shelf.locator('.projects li').count(), 3)
  assert.equal(await builder.locator('.blocks li').count(), 6)
  const doomed = shelf.locator('.projects li', {hasText: 'Untitled project'}).locator('button').last()
  await doomed.click()
  assert.equal(await shelf.locator('.projects li').count(), 3)
  await doomed.click()
  assert.equal(await shelf.locator('.projects li').count(), 2)

  await panel('tasks').getByRole('button', {name: 'Stow'}).click()
  await panel('notes').getByRole('button', {name: 'Close'}).click()
  await panel('builder').locator('header strong').click()
  await settled()
  const layout = () => page.locator('section:visible').evaluateAll(all => Object.fromEntries(all.map(e =>
    [e.ariaLabel, [e.style.left, e.style.top, e.style.width, e.style.height, e.style.zIndex]])))
  const before = await layout()
  assert.equal(Object.keys(before).length, 4)
  await page.reload()
  await settled()
  assert.deepEqual(await layout(), before)
  assert.equal(await builder.locator('.blocks li').count(), 6)
  await slot('notes').click()
  assert.equal(await panel('notes').locator('textarea').inputValue(), 'Ask the Senate')
  await slot('tasks').click()
  await panel('tasks').getByText('1 of 2 left').waitFor()

  await choose('tasks')
  assert.equal(await panel('tasks').count(), 0)
  assert.equal(await slot('tasks').count(), 0)
  await page.reload()
  assert.equal(await page.locator('nav button').count(), 5)

  for (let i = 0; i < 6; i++) {
    await slot('notes').click()
    await panel('notes').getByRole('button', {name: 'Stow'}).click()
  }
  await slot('notes').click()
  await settled()
  assert(await panel('notes').isVisible())
  assert.equal(await page.locator('.window-ghost').count(), 0)

  await page.setViewportSize({width: 390, height: 700})
  await page.waitForFunction(() => [...document.querySelectorAll('section')].every(e => {
    const b = e.getBoundingClientRect()
    return b.left >= 0 && b.right <= innerWidth && b.bottom <= innerHeight
  }))
  for (const control of await page.locator('.choose, .arrange button').all()) {
    const box = await control.boundingBox()
    assert(box.x >= 0 && box.x + box.width <= 390)
  }
  await stowAll.click()
  await slot('projects').click()
  await panel('projects').getByRole('button', {name: 'Close'}).click({trial: true})
  await shot('4-narrow')
  await page.setViewportSize({width: 1440, height: 900})

  await stowAll.click()
  assert.equal(await page.locator('section:visible').count(), 0)
  await settled()
  await page.emulateMedia({reducedMotion: 'reduce'})
  await slot('notes').click()
  assert.equal(await panel('notes').evaluate(e => e.getAnimations().length), 0)
  await panel('notes').getByRole('button', {name: 'Stow'}).click()
  assert.equal(await page.locator('.window-ghost').count(), 0)

  await page.evaluate(() => { Storage.prototype.setItem = () => { throw Error('full') } })
  await slot('notes').click()
  await panel('notes').locator('textarea').fill('Unsaved')
  await page.getByText('could not save your last change').waitFor()
  assert.deepEqual(errors, [])
  console.log(browser.version(), 'PASS six tools, layout, projects, reload, motion and narrow screen')
}

chromium.launch({executablePath: process.env.CHROMIUM})
  .then(async browser => {
    try { await run(browser) } finally { await browser.close() }
  }).catch(error => { console.error(error); process.exitCode = 1 })
