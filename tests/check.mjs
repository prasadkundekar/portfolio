import { existsSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { preview } from 'vite'
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'

const outDir = join(tmpdir(), 'prasad-portfolio-check')
mkdirSync(outDir, { recursive: true })
const server = await preview({ preview: { port: 4180 } })
const base = 'http://localhost:4180'
const browser = await chromium.launch()
let pass = 0, fail = 0
const ok = (cond, name) => { cond ? pass++ : (fail++, console.log('FAIL', name)) }

ok(existsSync('public/og-image.png'), 'og-image.png exists')
ok(existsSync('public/robots.txt'), 'robots.txt exists')
ok(existsSync('public/favicon.svg'), 'favicon.svg exists')
ok(existsSync('public/_redirects'), '_redirects exists')
ok(existsSync('vercel.json'), 'vercel.json exists')

const routes = ['/', '/projects/taskflow', '/projects/documind', '/projects/hostelhub', '/projects/unknown', '/missing']

const scrollRevealAll = async (page) => {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.7))
    for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' })
      await new Promise((r) => setTimeout(r, 40))
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  })
  await page.waitForTimeout(1100)
}

for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  for (const path of routes) {
    const context = await browser.newContext({ viewport: { width, height: 800 } })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.goto(base + path)
    await page.waitForSelector('h1')
    await scrollRevealAll(page)
    const at = `${width} ${path}`
    const title = await page.title()
    const bodyText = await page.locator('main').innerText()
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow ${at}`)
    ok(!errors.length, `console ${at} ${errors}`)
    ok(!/security|session handling|access controls|authentication|user accounts|database-backed|HostelFinder|Not listed|Not documented|Placeholder:/i.test(bodyText), `clean copy ${at}`)
    ok(Boolean(await page.locator('link[rel="icon"]').getAttribute('href')), `favicon tag ${at}`)
    const { violations } = await new AxeBuilder({ page }).analyze()
    ok(!violations.length, `axe ${at} ${violations.map((v) => v.id)}`)
    await page.keyboard.press('Tab')
    ok(await page.evaluate(() => document.activeElement.textContent === 'Skip to content'), `skip first ${at}`)
    const total = await page.locator('a[href], button').count()
    let visible = 0
    for (let i = 1; i < total; i++) {
      await page.keyboard.press('Tab')
      if (await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle !== 'none' && document.activeElement.getClientRects().length > 0)) visible++
    }
    ok(visible === total - 1 - (await page.locator('a:not(:visible), button:not(:visible)').count()), `focus ring ${at} ${visible}/${total - 1}`)

    if (path === '/') {
      ok(title.includes('Prasad Kundekar'), `home title ${at}`)
      ok((await page.locator('a[href="mailto:prasadkundekar292@gmail.com"]').count()) === 1, `mailto link ${at}`)
      ok((await page.locator('a[href="https://github.com/prasadkundekar"][target="_blank"]').count()) === 1, `github link ${at}`)
      ok((await page.locator('a[href="https://www.linkedin.com/in/prasad-kundekar-726999318/"][target="_blank"]').count()) === 1, `linkedin link ${at}`)
      ok((await page.getByRole('button', { name: 'Copy email address' }).count()) === 1, `copy email button ${at}`)
      ok(bodyText.includes('Centre for Development of Advanced Computing (C-DAC)'), `cdac org ${at}`)
      ok(bodyText.includes('21 September 2026 – 20 January 2027'), `cdac dates ${at}`)
      ok(bodyText.includes('MTG, C-DAC Pune'), `cdac group ${at}`)
      ok(bodyText.includes('IP Bodh') && bodyText.includes('IPR Harness'), `cdac projects ${at}`)
      ok(bodyText.includes('8.16 / 10'), `education cgpa ${at}`)
      ok(bodyText.includes('LD-20250168058') && bodyText.includes('INCIP 2026'), `achievements ${at}`)
      ok(bodyText.includes('SportsVilla') && bodyText.includes('HotelOS'), `archive projects ${at}`)
      ok((await page.locator('a[href="https://github.com/prasadkundekar/TaskFlow"][target="_blank"]').count()) === 1, `taskflow repo ${at}`)
      ok((await page.locator('a[href="https://github.com/prasadkundekar/hostel-finder"][target="_blank"]').count()) === 1, `hostelhub repo ${at}`)
      if (width === 1440) {
        await page.getByRole('button', { name: 'AI', exact: true }).click()
        ok((await page.locator('#more-projects li h4').count()) === 1, 'archive AI filter')
        await page.getByRole('button', { name: 'All', exact: true }).click()
        ok((await page.locator('#more-projects li h4').count()) === 3, 'archive All filter')
      }
      await page.getByRole('link', { name: 'About', exact: true }).press('Enter')
      ok(await page.waitForFunction(() => location.hash === '#about' && document.activeElement.id === 'about', null, { timeout: 3000 }).then(() => true, () => false), `anchor ${at}`)
      if (width === 1440) {
        await page.keyboard.press('Control+k')
        ok(await page.getByRole('dialog').isVisible(), 'command palette opens')
        await page.getByLabel('Search portfolio commands').fill('DocuMind')
        ok((await page.getByRole('option', { name: /DocuMind AI/ }).count()) === 1, 'command palette filters')
        await page.keyboard.press('Escape')
        ok((await page.getByRole('dialog').count()) === 0, 'command palette closes')
      }
    }
    if (path === '/projects/taskflow') {
      ok(title.includes('TaskFlow'), `case title ${at}`)
      ok(bodyText.includes('LocalStorage') && bodyText.includes('Web Locks API') && bodyText.includes('PHP'), `taskflow stack ${at}`)
      ok(bodyText.includes('Playwright') && bodyText.includes('axe-core'), `taskflow testing ${at}`)
      ok(bodyText.includes('Undo completing, reopening or deleting a task while its notification is showing.'), `taskflow undo ${at}`)
      await page.reload()
      await page.waitForSelector('h1')
      ok((await page.locator('h1').innerText()).trim() === 'TaskFlow', `taskflow reload ${at}`)
      await page.locator('header').getByRole('link', { name: 'Selected work' }).press('Enter')
      await page.waitForURL('**/#work')
      ok(await page.waitForFunction(() => document.activeElement.id === 'work', null, { timeout: 3000 }).then(() => true, () => false), `back link ${at}`)
    }
    if (path === '/projects/documind') {
      ok(title.includes('DocuMind AI'), `documind title ${at}`)
      ok(/in development/i.test(bodyText) && bodyText.includes('pgvector'), `documind content ${at}`)
    }
    if (path === '/projects/hostelhub') {
      ok(title.includes('HostelHub'), `hostelhub title ${at}`)
      ok(bodyText.includes('Leaflet') && bodyText.includes('MongoDB'), `hostelhub content ${at}`)
    }
    if (path === '/missing' || path === '/projects/unknown') {
      ok(title.includes('Page Not Found'), `404 title ${at}`)
    }
    if (path === '/' && [390, 768, 1440].includes(width)) {
      await page.goto(base)
      await page.waitForSelector('h1')
      await scrollRevealAll(page)
      await page.screenshot({ path: join(outDir, `home-${width}-full.png`), fullPage: true })
      await page.locator('#experience').scrollIntoViewIfNeeded()
      await page.locator('#experience').screenshot({ path: join(outDir, `experience-${width}.png`) })
    }
    if (path === '/projects/documind' && width === 1440) {
      await page.screenshot({ path: join(outDir, 'documind-1440-full.png'), fullPage: true })
    }
    if (path === '/projects/hostelhub' && width === 1440) {
      await page.screenshot({ path: join(outDir, 'hostelhub-1440-full.png'), fullPage: true })
    }
    await context.close()
  }
}

console.log(`${pass} passed, ${fail} failed`)
await browser.close()
server.httpServer.close()
process.exit(fail ? 1 : 0)
