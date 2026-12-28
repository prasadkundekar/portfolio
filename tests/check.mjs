import { mkdirSync } from 'node:fs'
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
for (const width of [320, 390, 768, 1024, 1440, 1920]) {
  for (const path of ['/', '/projects/taskflow', '/missing']) {
    const context = await browser.newContext({ viewport: { width, height: 800 } })
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.goto(base + path); await page.waitForSelector('h1')
    const at = `${width} ${path}`
    const title = await page.title()
    const bodyText = await page.locator('main').innerText()
    ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow ${at}`)
    ok(!errors.length, `console ${at} ${errors}`)
    ok(!/security|session handling|access controls|authentication|user accounts|database-backed|HostelFinder|Not listed|Not documented|Placeholder:/i.test(bodyText), `clean copy ${at}`)
    const faviconHref = await page.locator('link[rel="icon"]').getAttribute('href')
    ok(Boolean(faviconHref), `favicon tag ${at}`)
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
    ok(visible === total - 1 - (await page.locator('a:not(:visible)').count()), `focus ring ${at} ${visible}/${total - 1}`)
    if (path === '/') {
      ok(title.includes('Prasad Kundekar'), `home title ${at}`)
      const hasMail = await page.locator('a[href="mailto:prasadkundekar292@gmail.com"]').count()
      const hasGithub = await page.locator('a[href="https://github.com/prasadkundekar"][target="_blank"]').count()
      const hasLinkedin = await page.locator('a[href="https://www.linkedin.com/in/prasad-kundekar-726999318/"][target="_blank"]').count()
      ok(hasMail === 1, `mailto link ${at}`)
      ok(hasGithub === 1, `github link ${at}`)
      ok(hasLinkedin === 1, `linkedin link ${at}`)
      ok(bodyText.includes('Internship, C-DAC'), `cdac experience ${at}`)
      await page.getByRole('link', { name: 'About', exact: true }).press('Enter')
      ok(await page.waitForFunction(() => location.hash === '#about' && document.activeElement.id === 'about', null, { timeout: 3000 }).then(() => true, () => false), `anchor ${at}`)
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
    if (path === '/missing') {
      ok(title.includes('Page Not Found'), `404 title ${at}`)
    }
    if (path === '/' && [320, 390, 768, 1440].includes(width)) {
      await page.goto(base)
      await page.waitForSelector('h1')
      await page.screenshot({ path: join(outDir, `home-${width}.png`) })
      await page.screenshot({ path: join(outDir, `home-${width}-full.png`), fullPage: true })
    }
    if (path === '/projects/taskflow' && [320, 390, 768, 1440].includes(width)) {
      await page.goto(base + path)
      await page.waitForSelector('h1')
      await page.screenshot({ path: join(outDir, `taskflow-${width}-full.png`), fullPage: true })
    }
    if (path === '/missing' && [390, 1440].includes(width)) {
      await page.goto(base + path)
      await page.waitForSelector('h1')
      await page.screenshot({ path: join(outDir, `notfound-${width}.png`) })
    }
    await context.close()
  }
}
console.log(`${pass} passed, ${fail} failed`)
await browser.close(); server.httpServer.close(); process.exit(fail ? 1 : 0)
