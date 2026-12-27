import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

const main = (page: Page) => page.getByRole('dialog', { name: 'Media Library' })
const card = (page: Page, n: number) => page.getByRole('row', { name: `photo-${n}.svg` })
const cardAction = async (page: Page, n: number, action: string) => {
  await card(page, n).hover()
  await card(page, n).locator(`[data-action="${action}"]`).click()
}

/** Every visible overlay must cover the window and be what a click lands on. */
const expectFullWindow = async (page: Page, selector: string) => {
  const overlay = page.locator(`${selector}:visible`)
  await expect(overlay).toHaveCount(1)
  expect(await overlay.boundingBox()).toEqual({ x: 0, y: 0, width: 1200, height: 800 })
  expect(
    await overlay.evaluate((el) => el.contains(document.elementFromPoint(3, 3))),
    `${selector} is on top`,
  ).toBe(true)
}

for (const inDialog of [false, true]) {
  test.describe(inDialog ? 'inside a Radix dialog' : 'on the page', () => {
    const host = (page: Page) => page.getByTestId('host')
    const expectHostOpen = async (page: Page) => {
      if (inDialog) await expect(host(page)).toBeVisible()
    }

    test.beforeEach(async ({ page }) => {
      await page.goto(inDialog ? '/?dialog' : '/')
      if (inDialog) await page.getByRole('button', { name: 'Open dialog' }).click()
      await page.getByRole('button', { name: 'Open picker' }).click()
      await expect(card(page, 1)).toBeVisible()
    })

    test('covers the window, and stays open while searching and selecting', async ({ page }) => {
      await expectFullWindow(page, '.fp-overlay')

      const search = main(page).locator('input[type="search"]').first()
      await search.click()
      await search.pressSequentially('photo-2')
      await expect(card(page, 1)).toHaveCount(0)
      await expect(search).toBeFocused()

      await card(page, 2).click()
      await main(page).getByRole('button', { name: 'Select 1' }).click()
      await expect(main(page)).toBeHidden()
      await expectHostOpen(page)
      await expect(page.locator('output')).toHaveText('1')
    })

    test('Escape closes only the picker, then the host dialog', async ({ page }) => {
      await page.keyboard.press('Escape')
      await expect(main(page)).toBeHidden()
      await expectHostOpen(page)
      await expect(page.getByRole('button', { name: 'Open picker' })).toBeFocused()

      if (inDialog) {
        await page.keyboard.press('Escape')
        await expect(host(page)).toHaveCount(0)
      }
    })

    test('Escape closes an open folder dropdown first', async ({ page }) => {
      await main(page).locator('.fp-fs-trigger').click()
      await expect(page.locator('.fp-fs-panel:visible')).toHaveCount(1)
      await page.keyboard.press('Escape')
      await expect(page.locator('.fp-fs-panel:visible')).toHaveCount(0)
      await expect(main(page)).toBeVisible()
      await expectHostOpen(page)
    })

    test('Tab stays inside the picker', async ({ page }) => {
      for (let i = 0; i < 30; i++) {
        await page.keyboard.press('Tab')
        expect(
          await page.evaluate(() => !!document.activeElement?.closest('.fp-overlay')),
          `after ${i + 1} tabs`,
        ).toBe(true)
      }
    })

    test('upload works', async ({ page }) => {
      await main(page).getByRole('button', { name: 'Upload', exact: true }).click()
      await expect(page.locator('.fp-overlay:visible')).toHaveCount(2)
      await page.keyboard.press('Escape')
      await expect(page.locator('.fp-overlay:visible')).toHaveCount(1)

      await main(page).getByRole('button', { name: 'Upload', exact: true }).click()
      await page.locator('.fp-file-input').setInputFiles({
        name: 'new.png',
        mimeType: 'image/png',
        buffer: Buffer.from('x'),
      })
      await expect(page.getByRole('row', { name: 'new.png' })).toBeVisible()

      // The toast is above the picker, centred at the bottom of the window.
      const box = await page.locator('.fp-toast').boundingBox()
      expect(Math.abs(box!.x + box!.width / 2 - 600)).toBeLessThan(2)
      expect(box!.y).toBeGreaterThan(700)
      await expectHostOpen(page)
    })

    test('edit, preview and delete work, each closed by one Escape', async ({ page }) => {
      const layers = page.locator('.fp-overlay:visible')

      await cardAction(page, 1, 'edit')
      await expect(layers).toHaveCount(2)
      await page.getByRole('textbox', { name: 'Alt text' }).fill('A photo')
      await page.keyboard.press('Escape')
      await expect(layers).toHaveCount(1)

      await cardAction(page, 1, 'preview')
      await expectFullWindow(page, '.fp-preview')
      await page.keyboard.press('Escape')
      await expect(layers).toHaveCount(1)

      await cardAction(page, 1, 'delete')
      await expectFullWindow(page, '.fp-mini')
      await page.keyboard.press('Escape')
      await expect(layers).toHaveCount(1)
      await expect(card(page, 1)).toBeVisible()

      await cardAction(page, 1, 'delete')
      await page.locator('.fp-mini .fp-btn--danger').click()
      await expect(card(page, 1)).toHaveCount(0)
      await expect(main(page)).toBeVisible()
      await expectHostOpen(page)
    })

    test('can be opened again', async ({ page }) => {
      await page.keyboard.press('Escape')
      if (inDialog) {
        // Radix mounts a new content element, so the container changes too.
        await page.keyboard.press('Escape')
        await page.getByRole('button', { name: 'Open dialog' }).click()
      }
      await page.getByRole('button', { name: 'Open picker' }).click()
      await expectFullWindow(page, '.fp-overlay')
    })
  })
}

for (const theme of ['light', 'dark']) {
  test(`has no axe violations in the ${theme} theme`, async ({ page }) => {
    await page.goto(`/?theme=${theme}`)
    await page.getByRole('button', { name: 'Open picker' }).click()
    await card(page, 1).click()
    await expect(main(page).locator('.fp-chip')).toBeVisible()
    // Colors are only final once the fade-in is over.
    await page.evaluate(() =>
      Promise.all(
        document
          .getAnimations()
          .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
          .map((a) => a.finished.catch(() => {})),
      ),
    )
    const { violations } = await new AxeBuilder({ page })
      .include('.fp-host')
      .options({ rules: { 'label-content-name-mismatch': { enabled: true } } })
      .analyze()
    expect(
      violations.map((v) => ({
        id: v.id,
        nodes: v.nodes.map((n) => `${n.html.slice(0, 120)} :: ${n.failureSummary}`),
      })),
    ).toEqual([])
  })
}
