const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')

async function run(browser) {
  const page = await browser.newPage({viewport: {width: 1920, height: 900}})
  page.setDefaultTimeout(3000)
  const errors = []
  page.on('pageerror', e => errors.push(e))
  await page.goto(pathToFileURL(__dirname + '/../SOC-sockets/SOC-fixture.html').href)
  const slot = page.locator('nav button').first()
  const panel = page.locator('section').first()
  const field = page.locator('textarea')
  const stow = panel.getByText('Stow')
  const close = panel.getByText('Close')
  const focused = async el => assert(await el.evaluate(e => e === document.activeElement))
  async function reachable() {
    for (const el of [panel, stow, close]) {
      assert(await el.evaluate(e => {
        const b = e.getBoundingClientRect()
        return b.left >= 0 && b.top >= 0 && b.right <= innerWidth && b.bottom <= innerHeight
      }))
    }
    await close.click({trial:true})
    await stow.click({trial:true})
  }
  await page.evaluate(() => {
    window.events = []
    const mount = draft.mount
    draft.mount = body => {
      events.push('mount')
      const api = mount(body)
      for (const name of ['suspend','resume','dispose','resize']) {
        const fn = api[name]
        api[name] = arg => { events.push(name); fn(arg) }
      }
      return api
    }
  })
  await slot.click()
  await slot.click()
  assert.equal(await field.count(), 1)
  await focused(field)
  await reachable()
  await field.fill('Rome')
  const original = await panel.boundingBox()
  async function drag(side, dx, dy) {
    const b = await panel.locator('.resize.' + side).boundingBox()
    const x = b.x + b.width - 3, y = b.y + b.height - 3
    await page.mouse.move(x, y)
    await page.mouse.down()
    await page.mouse.move(x + dx, y + dy, {steps:4})
    await page.mouse.up()
  }
  for (const side of ['n','s','w','e','nw','ne','sw','se']) {
    const dx = side.includes('w') ? -20 : side.includes('e') ? 20 : 0
    const dy = side.includes('n') ? -20 : side.includes('s') ? 20 : 0
    await drag(side, dx, dy)
    assert.deepEqual(await panel.boundingBox(), {
      x: original.x + Math.min(dx,0), y: original.y + Math.min(dy,0),
      width: original.width + Math.abs(dx), height: original.height + Math.abs(dy)
    })
    await drag(side, -dx, -dy)
    assert.deepEqual(await panel.boundingBox(), original)
  }
  await drag('se', 410, 350)
  assert.equal((await panel.boundingBox()).width,800)
  assert.equal((await panel.boundingBox()).height,600)
  await drag('se', -520, -450)
  assert.equal((await panel.boundingBox()).width,310)
  assert.equal((await panel.boundingBox()).height,180)
  await panel.locator('.se').press('ArrowRight')
  await panel.locator('.se').press('Shift+ArrowDown')
  const title = panel.locator('header strong')
  async function moveTitle(x, y) {
    const b = await title.boundingBox()
    await page.mouse.move(b.x + 12, b.y + 12)
    await page.mouse.down()
    await page.mouse.move(x, y, {steps:5})
    await page.mouse.up()
  }
  const sized = {...original, width:320, height:181}
  assert.deepEqual(await panel.boundingBox(), sized)
  await moveTitle(1, 1)
  assert.deepEqual(await panel.boundingBox(), {...sized, x:0, y:0})
  await moveTitle(1919, 899)
  assert.deepEqual(await panel.boundingBox(), {...sized, x:1600, y:719})
  await reachable()
  await moveTitle(621, 221)
  await page.mouse.move(800, 500)
  assert.deepEqual(await panel.boundingBox(), {...sized, x:600, y:200})
  await title.press('ArrowLeft')
  await title.press('Shift+ArrowDown')
  const moved = {...sized, x:590, y:201}
  assert.deepEqual(await panel.boundingBox(), moved)
  await field.press('ArrowLeft')
  assert.deepEqual(await panel.boundingBox(), moved)
  await stow.click()
  await slot.click()
  assert.deepEqual(await panel.boundingBox(), moved)
  assert.equal(await field.inputValue(), 'Rome')
  await focused(field)
  await stow.click()
  await focused(slot)
  assert(await panel.isHidden())
  await page.keyboard.press('Tab')
  assert(await page.evaluate(() => !document.activeElement.closest('section')))
  await page.setViewportSize({width:360, height:300})
  await slot.click()
  await focused(field)
  assert.equal(await field.inputValue(), 'Rome')
  await reachable()
  await page.evaluate(() => canvas.resize('draft','first',1,1))
  assert.equal((await panel.boundingBox()).width,310)
  await page.setViewportSize({width:260,height:160})
  await page.waitForFunction(() => document.querySelector('section').offsetWidth === 260)
  await reachable()
  await close.click()
  await focused(slot)
  assert.deepEqual(await page.evaluate(() => events.filter(e => e !== 'resize')),
    ['mount','suspend','resume','suspend','resume','dispose'])
  await page.setViewportSize({width:900,height:600})
  await slot.click()
  assert.equal(await field.inputValue(), '')
  await field.fill('Independent')
  const draftPanel = page.locator('section[aria-label="Draft"]')
  const draftBounds = await draftPanel.boundingBox()
  const other = page.locator('#counter-slot')
  const tally = page.locator('section[aria-label="Counter"]')
  const plus = tally.getByRole('button', {name:'Increase'})
  const value = tally.locator('output')
  await other.click()
  await focused(plus)
  async function front(expected) {
    assert.equal(await page.evaluate(() =>
      document.elementFromPoint(450, 150).closest('section').ariaLabel), expected)
  }
  await front('Counter')
  await page.mouse.click(240, 155)
  await focused(field)
  await front('Draft')
  await field.selectText()
  await page.keyboard.press('Tab')
  await focused(draftPanel.locator('.se'))
  await page.keyboard.press('Tab')
  await focused(tally.locator('strong'))
  await front('Counter')
  await page.mouse.move(240, 85)
  await page.mouse.down()
  await front('Draft')
  await page.mouse.move(270, 105, {steps:4})
  await page.mouse.up()
  assert.deepEqual(await draftPanel.boundingBox(), {...draftBounds,x:240,y:76})
  assert.deepEqual(await field.evaluate(el => [el.selectionStart, el.selectionEnd]), [0,11])
  await page.mouse.move(270, 105)
  await page.mouse.down()
  await page.mouse.move(240, 85)
  await page.mouse.up()
  await other.click()
  await front('Counter')
  await plus.click()
  await plus.click()
  await tally.locator('strong').press('ArrowRight')
  await tally.locator('.se').press('ArrowDown')
  const bounds = await tally.boundingBox()
  assert.deepEqual(bounds, {x:290,y:56,width:340,height:230})
  assert.deepEqual(await draftPanel.boundingBox(), draftBounds)
  await tally.getByText('Stow').click()
  await front('Draft')
  await focused(other)
  await focusedAfterDraftRestore()
  async function focusedAfterDraftRestore() {
    await draftPanel.locator('strong').press('ArrowLeft')
    await draftPanel.locator('.se').press('ArrowRight')
    await draftPanel.getByText('Stow').click()
    await slot.click()
    await focused(field)
    assert.equal(await field.inputValue(), 'Independent')
    assert.deepEqual(await draftPanel.boundingBox(), {...draftBounds,x:draftBounds.x-10,width:490})
  }
  await other.click()
  await focused(plus)
  await front('Counter')
  assert.equal(await value.innerText(), '2')
  assert.deepEqual(await tally.boundingBox(), bounds)
  await slot.click()
  await draftPanel.getByText('Close').click()
  assert.equal(await value.innerText(), '2')
  await tally.getByText('Close').click()
  await focused(other)
  await page.evaluate(() => canvas.connect(document.querySelector('#counter-slot'), draft))
  await other.click()
  await focused(field)
  assert.equal(await field.inputValue(), '')
  await draftPanel.getByText('Close').click()
  await page.evaluate(() => canvas.connect(document.querySelector('#counter-slot'), counter))
  await slot.click()
  await field.fill('Survives')
  await other.click()
  assert.equal(await value.innerText(), '0')
  await tally.getByText('Close').click()
  assert.equal(await field.inputValue(), 'Survives')
  await page.evaluate(() => {
    const button = document.createElement('button')
    button.textContent = 'Broken'
    document.querySelector('nav').append(button)
    canvas.connect(button, {...draft, instance:'broken', title:'Broken',
      mount() { throw Error('intentional') }})
  })
  await page.getByText('Broken',{exact:true}).first().click()
  assert.equal(await page.getByRole('alert').innerText(),'Broken unavailable')
  await focused(page.getByText('Stow').last())
  await slot.click()
  await field.fill('Still usable')
  assert.equal(await field.inputValue(),'Still usable')
  assert.deepEqual(errors,[])
  console.log(browser.version(), 'PASS dual adapters, move, resize and six fixture cases')
}

chromium.launch({executablePath:process.env.CHROMIUM})
  .then(async browser => {
    try { await run(browser) } finally { await browser.close() }
  }).catch(error => { console.error(error); process.exitCode = 1 })
