import { expect, test as base, type Page } from '@playwright/test'
import { APPS, DOCK, EXPLORE_MENU, FINDER_APPS, SIDEBAR, type AppConfig, type AppId } from '../src/config/apps'

// Every test fails on console errors, page crashes or failed requests.
const test = base.extend<{ page: Page }>({
  page: async ({ page }, use) => {
    const problems: string[] = []
    page.on('console', m => m.type() === 'error' && problems.push(m.text()))
    page.on('pageerror', e => problems.push(e.message))
    page.on('response', r => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`))
    await use(page)
    expect(problems).toEqual([])
  },
})

const PHONE = { width: 390, height: 844 }
const FOLDER_APPS: Record<string, AppId> = {
  Intelligence: 'intelligence', Production: 'work', Work: 'work', 'About Us': 'about', Strategy: 'services', Community: 'community',
  Contact: 'contact', 'UNGEN Originals': 'gallery', Eye: 'intelligence', Creative: 'manifesto', Media: 'media', Marketing: 'services',
}
/** Splits long loops into tests that can run in parallel. */
const inGroups = <T,>(items: T[], size = 4) => Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, (i + 1) * size))
const app = (id: AppId): AppConfig => APPS[id]
const win = (page: Page, id: AppId) => page.getByRole('region', { name: app(id).title, exact: true })
const folder = (page: Page, name: string) => page.getByRole('button', { name: `${name} Folder`, exact: true })
const dock = (page: Page) => page.getByRole('navigation', { name: 'UNGEN OS Application Dock' })
const dockItem = (page: Page, id: AppId) => dock(page).getByRole('button', { name: new RegExp(`^${app(id).name}(,|$)`) })
const settle = (page: Page) => page.evaluate(() => Promise.all(document.getAnimations().map(a => a.finished.catch(() => {}))))
const box = async (page: Page, id: AppId) => {
  await settle(page)
  return (await win(page, id).boundingBox())!
}

test.describe('desktop', () => {
  test.use({ viewport: { width: 1440, height: 900 } })
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await expect(dock(page)).toBeVisible()
  })

for (const group of inGroups(Object.entries(FOLDER_APPS), 3)) {
    test(`a click selects and a double-click opens: ${group.map(([name]) => name).join(', ')}`, async ({ page }) => {
      for (const [name, id] of group) {
        await folder(page, name).click()
        await expect(folder(page, name)).toHaveClass(/is-selected/)
        await expect(win(page, id)).toHaveCount(0)
        await folder(page, name).dblclick()
        await expect(win(page, id)).toBeVisible()
        await win(page, id).getByRole('button', { name: 'Close', exact: true }).click()
        await expect(win(page, id)).toHaveCount(0)
      }
    })
  }

  test('folders open from the keyboard', async ({ page }) => {
    await folder(page, 'Contact').press('Enter')
    await expect(win(page, 'contact')).toBeVisible()
  })

  test('folders can be dragged and stay on screen', async ({ page }) => {
    const before = (await folder(page, 'Work').boundingBox())!
    await page.mouse.move(before.x + 60, before.y + 50)
    await page.mouse.down()
    await page.mouse.move(before.x + 160, before.y + 130, { steps: 5 })
    await page.mouse.up()
    const after = (await folder(page, 'Work').boundingBox())!
    expect(Math.round(after.x - before.x)).toBe(100)
    expect(Math.round(after.y - before.y)).toBe(80)
    await expect(win(page, 'work')).toHaveCount(0)
    await page.mouse.move(after.x + 60, after.y + 50)
    await page.mouse.down()
    await page.mouse.move(-500, -500, { steps: 5 })
    await page.mouse.up()
    const clamped = (await folder(page, 'Work').boundingBox())!
    expect(Math.round(clamped.x)).toBe(0)
    expect(Math.round(clamped.y)).toBe(28)
  })

for (const group of inGroups([...DOCK.main, ...DOCK.utilities])) {
    test(`dock icons open and show a running dot: ${group.join(', ')}`, async ({ page }) => {
      for (const id of group) {
        await dockItem(page, id).click()
        await expect(win(page, id)).toBeVisible()
        await expect(dockItem(page, id).locator('.dock-dot')).toBeVisible()
        await win(page, id).getByRole('button', { name: 'Close', exact: true }).click()
        await expect(dockItem(page, id).locator('.dock-dot')).toHaveCount(0)
      }
    })
  }

  test('the dock magnifies and shows a tooltip on hover', async ({ page }) => {
    await dockItem(page, 'intelligence').hover()
    await settle(page)
    await expect(dockItem(page, 'intelligence').locator('.dock-tip')).toHaveCSS('opacity', '1')
    expect((await dockItem(page, 'intelligence').boundingBox())!.width).toBeGreaterThan(50)
  })

  test('windows minimise, restore, maximise and return to size', async ({ page }) => {
    await dockItem(page, 'work').click()
    const original = await box(page, 'work')
    await win(page, 'work').getByRole('button', { name: 'Maximize' }).click()
    expect(await box(page, 'work')).toEqual({ x: 10, y: 36, width: 1420, height: 786 })
    await win(page, 'work').getByRole('button', { name: 'Restore' }).click()
    expect(await box(page, 'work')).toEqual(original)
    await win(page, 'work').getByRole('button', { name: 'Minimize' }).click()
    await expect(win(page, 'work')).toBeHidden()
    await expect(dockItem(page, 'work').locator('.is-min')).toBeVisible()
    await dockItem(page, 'work').click()
    await expect(win(page, 'work')).toBeVisible()
    expect(await box(page, 'work')).toEqual(original)
  })

  test('an app without a dock slot can still be restored from the dock', async ({ page }) => {
    await folder(page, 'Creative').dblclick()
    await win(page, 'manifesto').getByRole('button', { name: 'Minimize' }).click()
    await expect(win(page, 'manifesto')).toBeHidden()
    await dockItem(page, 'manifesto').click()
    await expect(win(page, 'manifesto')).toBeVisible()
  })

  test('several windows stack, focus and drag', async ({ page }) => {
    await dockItem(page, 'about').click()
    await dockItem(page, 'work').click()
    await expect(win(page, 'about')).toHaveClass(/is-inactive/)
    await expect(page.locator('.os-menubar')).toContainText('Work')
    const start = await box(page, 'about')
    await page.mouse.move(start.x + 5, start.y + 300)
    await page.mouse.down()
    await page.mouse.up()
    await expect(win(page, 'about')).not.toHaveClass(/is-inactive/)
    await expect(win(page, 'work')).toHaveClass(/is-inactive/)
    await page.mouse.move(start.x + 120, start.y + 12)
    await page.mouse.down()
    await page.mouse.move(start.x + 320, start.y + 112, { steps: 5 })
    await page.mouse.up()
    const moved = await box(page, 'about')
    expect([moved.x - start.x, moved.y - start.y]).toEqual([200, 100])
    await win(page, 'about').getByRole('button', { name: 'Close', exact: true }).click()
    await expect(win(page, 'work')).not.toHaveClass(/is-inactive/)
  })

  test('raised windows never cover the menu bar or dock', async ({ page }) => {
    await dockItem(page, 'about').click()
    await dockItem(page, 'work').click()
    for (let i = 0; i < 12; i++) for (const id of ['about', 'work'] as const) await win(page, id).dispatchEvent('pointerdown')
    await win(page, 'work').getByRole('button', { name: 'Maximize' }).click()
    await dockItem(page, 'contact').click()
    await page.getByRole('button', { name: 'Login' }).click()
    await expect(win(page, 'login')).toBeVisible()
  })

  test('context menus work on folders and the desktop', async ({ page }) => {
    await folder(page, 'Media').click({ button: 'right' })
    await page.getByRole('menuitem', { name: /Get Info/ }).click()
    await expect(page.getByText('Media Folder · Macintosh HD')).toBeVisible()
    await folder(page, 'Media').click({ button: 'right' })
    await page.getByRole('menuitem', { name: /Open Folder/ }).click()
    await expect(win(page, 'media')).toBeVisible()
    await page.mouse.click(1380, 700, { button: 'right' })
    await page.getByRole('menuitem', { name: 'Toggle Folder Taglines' }).click()
    await expect(page.getByRole('menu')).toHaveCount(0)
    await expect(page.getByText('MAKE SOME NOISE')).toHaveCSS('opacity', '1')
    await page.mouse.click(1380, 700, { button: 'right' })
    await page.keyboard.press('Escape')
    await expect(page.getByRole('menu')).toHaveCount(0)
  })

  test('search finds apps, folders and intelligence modules', async ({ page }) => {
    await page.keyboard.press('Control+k')
    const dialog = page.getByRole('dialog', { name: 'Spotlight Search' })
    await expect(dialog.getByRole('textbox')).toBeFocused()
    await page.keyboard.type('brand intel')
    await page.keyboard.press('Enter')
    await expect(dialog).toHaveCount(0)
    await expect(win(page, 'intelligence')).toContainText('Define positioning, narrative tension')
    await page.getByRole('button', { name: 'Spotlight Search' }).click()
    await page.keyboard.type('zzz')
    await expect(dialog).toContainText('No results')
    await page.keyboard.press('Escape')
    await expect(dialog).toHaveCount(0)
  })

  test('share dialog copies the link', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.evaluate(() => Object.defineProperty(navigator, 'share', { value: undefined }))
    await page.mouse.click(1380, 700, { button: 'right' })
    await page.getByRole('menuitem', { name: /Share UNGEN OS/ }).click()
    await page.getByRole('button', { name: 'Copy Link' }).click()
    await expect(page.getByText('Link copied to clipboard.')).toBeVisible()
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('https://ungen.studio/os')
  })

  test('controls inside the apps work', async ({ page }) => {
    await folder(page, 'Strategy').dblclick()
    await expect(win(page, 'services').locator('.ring-2')).toContainText('Brand & Marketing Strategy')
    await win(page, 'services').getByRole('button', { name: 'Brief Us →' }).first().click()
    await win(page, 'contact').getByRole('button', { name: /Send Enquiry/ }).click()
    await expect(page.getByText('PROTOTYPE FORM —')).toBeVisible()
    await dockItem(page, 'ungen-ai').click()
    await win(page, 'ungen-ai').getByRole('button', { name: 'Story' }).click()
    await expect(win(page, 'ungen-ai')).toContainText('Q1 / HUMAN ANCHOR')
    await page.getByRole('button', { name: 'Login' }).click()
    await win(page, 'login').getByRole('button', { name: /Sign In/ }).click()
    await expect(page.getByText('PROTOTYPE LOGIN —')).toBeVisible()
  })

  test('full archive filters, searches and pages through the lightbox', async ({ page }) => {
    await folder(page, 'UNGEN Originals').dblclick()
    await expect(win(page, 'gallery')).toContainText('FILTER: UNGEN ORIGINALS')
    await win(page, 'gallery').getByRole('button', { name: 'Full Archive ↗' }).click()
    const archive = win(page, 'gallery-archive')
    await expect(archive).toContainText('12 ARCHIVED VISUALS')
    await archive.getByRole('button', { name: 'EXPERIMENTS', exact: true }).click()
    await expect(archive).toContainText('2 ARCHIVED VISUALS')
    await archive.getByRole('button', { name: /Risograph Grid/ }).click()
    const lightbox = page.getByRole('dialog', { name: 'Visual archive viewer' })
    await expect(lightbox).toContainText('01 / 02')
    await page.keyboard.press('ArrowRight')
    await expect(lightbox).toContainText('02 / 02')
    await page.keyboard.press('Escape')
    await expect(lightbox).toHaveCount(0)
    await archive.getByRole('textbox').fill('nothing here')
    await archive.getByRole('button', { name: 'Reset Archive Filters' }).click()
    await expect(archive).toContainText('12 ARCHIVED VISUALS')
  })

  test('full brief board filters and validates the interest form', async ({ page }) => {
    await dockItem(page, 'briefs').click()
    await win(page, 'briefs').getByRole('button', { name: 'Full Board ↗' }).click()
    const board = win(page, 'brief-board')
    await board.getByRole('button', { name: 'FILM', exact: true }).click()
    await expect(board.getByRole('article')).toHaveCount(1)
    await board.getByRole('button', { name: 'Express Interest →' }).click()
    await board.getByRole('button', { name: 'Submit Interest →' }).click()
    await expect(board).toContainText('Please complete Name')
    await board.getByLabel('Full Name').fill('Test')
    await board.getByLabel('Email').fill('test@example.com')
    await board.getByLabel('Reel').fill('https://example.com')
    await board.getByRole('button', { name: 'Submit Interest →' }).click()
    await expect(board).toContainText('was not sent anywhere')
  })

  test('typed text survives minimising and resizing to a phone', async ({ page }) => {
    await dockItem(page, 'contact').click()
    await win(page, 'contact').getByLabel('Your Name').fill('Asha')
    await win(page, 'contact').getByRole('button', { name: 'Minimize' }).click()
    await dockItem(page, 'contact').click()
    await page.setViewportSize(PHONE)
    await expect(win(page, 'contact').getByLabel('Your Name')).toHaveValue('Asha')
  })
})

// These loop over every entry, so they also run with reduced motion to cover that mode.
test.describe('navigation, reduced motion', () => {
  test.use({ viewport: { width: 1440, height: 900 }, contextOptions: { reducedMotion: 'reduce' } })
  const opensThenCloses = async (page: Page, id: AppId) => {
    await expect(win(page, id)).toBeVisible()
    await win(page, id).getByRole('button', { name: 'Close', exact: true }).click()
  }

for (const group of inGroups(FINDER_APPS.slice(1), 6)) {
    test(`Finder entries open their apps: ${group.join(', ')}`, async ({ page }) => {
      await page.goto('/?app=finder')
      for (const id of group) {
        await win(page, 'finder').locator('.win-body').getByRole('button').filter({ hasText: new RegExp(`/${id}$`) }).click()
        await opensThenCloses(page, id)
      }
    })
  }

  test('every sidebar entry opens its app', async ({ page }) => {
    await page.goto('/?app=finder')
    for (const [id, label] of SIDEBAR.slice(1)) {
      await win(page, 'finder').locator('.win-sidebar').getByRole('button', { name: label, exact: true }).click()
      await opensThenCloses(page, id)
    }
  })

  test('every Explore entry opens its app', async ({ page }) => {
    await page.goto('/')
    for (const [id, label] of EXPLORE_MENU) {
      await page.getByRole('button', { name: 'Explore ▾' }).click()
      await page.locator('.os-menubar').getByRole('button', { name: label, exact: true }).click()
      await opensThenCloses(page, id)
    }
  })
})

test.describe('phone', () => {
  test.use({ viewport: PHONE, hasTouch: true, isMobile: true })

for (const group of inGroups(Object.entries(FOLDER_APPS))) {
    test(`one tap opens a full-screen panel: ${group.map(([name]) => name).join(', ')}`, async ({ page }) => {
      await page.goto('/')
      for (const [name, id] of group) {
        await folder(page, name).tap()
        await expect(win(page, id)).toBeVisible()
        expect((await box(page, id)).width).toBe(PHONE.width)
        await win(page, id).getByRole('button', { name: 'Close', exact: true }).tap()
        await expect(win(page, id)).toHaveCount(0)
      }
    })
  }

for (const group of inGroups(Object.keys(APPS) as AppId[], 7)) {
    test(`no sideways overflow: ${group.join(', ')}`, async ({ page }) => {
      for (const id of group) {
        await page.goto(`/?app=${id}`)
        const overflow = await win(page, id).locator('.win-body').evaluate(el => el.scrollWidth - el.clientWidth)
        expect(overflow, id).toBe(0)
      }
    })
  }
})

for (const [width, height] of [[2560, 1440], [1920, 1080], [1366, 768], [1280, 600], [1024, 768], [768, 1024], [844, 390], [390, 844], [320, 568]]) {
  test(`layout holds at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    const folders = page.locator('.sticker-folder')
    const boxes = await folders.evaluateAll(els => els.map(el => el.querySelector('.sf-icon-box')!.getBoundingClientRect().toJSON() as DOMRect))
    for (const [i, a] of boxes.entries()) {
      expect(a.left).toBeGreaterThanOrEqual(0)
      expect(a.right).toBeLessThanOrEqual(width)
      for (const b of boxes.slice(i + 1)) expect(a.right <= b.left || b.right <= a.left || a.bottom <= b.top || b.bottom <= a.top, 'folders overlap').toBe(true)
    }
    const nav = (await page.getByRole('navigation').boundingBox())!
    expect(nav.x).toBeGreaterThanOrEqual(0)
    expect(nav.x + nav.width).toBeLessThanOrEqual(width)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await page.goto('/?app=finder')
    const finder = await box(page, 'finder')
    expect(finder.x).toBeGreaterThanOrEqual(0)
    expect(finder.x + finder.width).toBeLessThanOrEqual(width)
  })
}
