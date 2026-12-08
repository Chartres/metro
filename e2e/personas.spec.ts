// Persona journeys from docs/PERSONAS.md that no other spec walks. The rest live in metro,
// picks-*, iterate-2026-11-04 and history-text specs; the map below says which.
import { expect, test, type Page } from '@playwright/test'

// Same contract as metro.spec.ts: flash rings keep animating, so committed shots refresh only
// with UPDATE_SHOTS=1.
const SHOT_DIR = process.env.UPDATE_SHOTS ? 'e2e/shots' : 'test-results/shots'
const shot = async (page: Page, name: string) => {
  await page.evaluate(() =>
    Promise.all(document.getAnimations().filter((a) => a instanceof CSSTransition).map((a) => a.finished)),
  )
  await page.screenshot({ path: `${SHOT_DIR}/${name}.png`, fullPage: false })
}

test.use({ viewport: { width: 390, height: 844 } })

test('P2 Klára: lives at Háje — when did her station open, and what was it called?', async ({ page }) => {
  await page.goto('/')
  // dispatchEvent: the station's <g> bbox includes its label (see metro.spec.ts)
  await page.locator('.station[data-id="haje"]').dispatchEvent('click')
  const detail = page.locator('#detailPanel')
  await expect(detail.locator('h3')).toHaveText('Háje')
  await expect(detail).toContainText('Opened on Line C: 7 November 1980')
  await expect(detail).toContainText('Former name: Kosmonautů (until 22 February 1990)')
  await shot(page, 'persona-klara-haje')

  // the day it opened, under its old name: back to the Timeline tab, then its event
  await page.locator('button[data-tab="events"]').click()
  await page.locator('.ev', { hasText: 'Line C extends south to Háje' }).click()
  await expect(page.locator('#dateLabel')).toHaveText('November 1980')
  await expect(page.locator('.station[data-id="haje"] text')).toHaveText('Kosmonautů')
})

test('P7 Pavla: remembers the 2002 flood — the event is there, the closed stations are not', async ({ page }) => {
  await page.goto('/')
  const flood = page.locator('.ev', { hasText: 'Catastrophic flooding' })
  await flood.click()
  await expect(page.locator('#eventBanner')).toContainText('Catastrophic flooding')
  await expect(page.locator('#dateLabel')).toHaveText('August 2002')
  await expect(flood).toContainText('inundate 19 stations')
  // Gap (PERSONAS.md P7): the map has no closures, so every station open by then stays drawn.
  await page.evaluate(() => window.scrollTo(0, 0))
  await shot(page, 'persona-pavla-flood-2002')
})
