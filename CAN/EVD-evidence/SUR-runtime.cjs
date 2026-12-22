const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')

async function run(browser) {
  const page = await browser.newPage({viewport: {width: 900, height: 600}})
  page.setDefaultTimeout(3000)
  const errors = []
  page.on('pageerror', e => errors.push(e))
  await page.goto(pathToFileURL(__dirname + '/../SOC-sockets/SOC-fixture.html').href)
  const slots = page.locator('nav')
  const slot = slots.locator('button').first()
  const panel = page.locator('section[aria-label="Draft"]')
  async function fits(width, height) {
    await page.waitForFunction(({width, height}) => {
      const b = document.querySelector('#surface').getBoundingClientRect()
      return b.x === 0 && b.y === 0 && b.width === width && b.height === height
    }, {width, height})
    const row = await slots.boundingBox()
    assert(row.width > 0 && row.y >= 0 && row.y + row.height <= height)
  }
  await fits(900, 600)
  await slot.click()
  await panel.locator('header strong').press('ArrowLeft')
  assert.deepEqual(await panel.boundingBox(), {x:200, y:56, width:480, height:320})
  await page.setViewportSize({width: 360, height: 300})
  await fits(360, 300)
  await page.waitForFunction(() => document.querySelector('section').offsetWidth === 360)
  assert.deepEqual(await panel.boundingBox(), {x:0, y:0, width:360, height:300})
  await panel.getByText('Close').click()
  await page.setViewportSize({width: 900, height: 600})
  await fits(900, 600)
  await slot.click()
  await panel.locator('header strong').press('ArrowLeft')
  await panel.getByText('Stow').click()
  await page.setViewportSize({width: 360, height: 300})
  await fits(360, 300)
  assert(await panel.isHidden())
  await slot.click()
  assert(await page.evaluate(() => document.activeElement.tagName === 'TEXTAREA'))
  assert.deepEqual(await panel.boundingBox(), {x:0, y:0, width:360, height:300})
  assert.deepEqual(errors, [])
  console.log(browser.version(), 'PASS surface fills viewport and reports resize while open and stowed')
}

chromium.launch({executablePath:process.env.CHROMIUM})
  .then(async browser => {
    try { await run(browser) } finally { await browser.close() }
  }).catch(error => { console.error(error); process.exitCode = 1 })
