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
  Contact: 'contact', 'UNGEN Originals': 'gallery', Eye: 'intelligence', Media: 'media', Marketing: 'services',
}
/** Splits long loops into tests that can run in parallel. */
const inGroups = <T,>(items: T[], size = 4) => Array.from({ length: Math.ceil(items.length / size) }, (_, i) => items.slice(i * size, (i + 1) * size))
const app = (id: AppId): AppConfig => APPS[id]
const win = (page: Page, id: AppId) => page.getByRole('region', { name: app(id).title, exact: true })
const folder = (page: Page, name: string) => page.getByRole('button', { name: `${name} Folder`, exact: true })
const dock = (page: Page) => page.getByRole('navigation', { name: 'UNGEN OS Application Dock' })
const dockItem = (page: Page, id: AppId) => dock(page).getByRole('button', { name: new RegExp(`^${app(id).name}(,|$)`) })
/** Waits for animations and for web fonts, which load on first use and change text heights. */
const settle = (page: Page) => page.evaluate(() => Promise.all([document.fonts.ready, ...document.getAnimations().map(a => a.finished.catch(() => {}))]))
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

for (const group of inGroups(DOCK)) {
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

  test('the desktop and dock hold exactly the expected items', async ({ page }) => {
    await expect(page.locator('.sticker-folder .sf-label')).toHaveText(['Intelligence', 'Production', 'Work', 'About Us', 'Strategy', 'Community', 'Contact', 'UNGEN Originals', 'Eye', 'Media', 'Marketing'])
    await expect(dock(page).locator('.dock-tip')).toHaveText(['Finder', 'About UNGEN', 'Work', 'Services', 'Gallery', 'Creators', 'UNGEN AI', 'Intelligence Suite', 'Media & Audio', 'Community', 'Contact'])
  })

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
    expect(await box(page, 'work')).toEqual({ x: 10, y: 44, width: 1420, height: 778 })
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
    await page.goto('/?app=manifesto')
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

  test('new windows open clear of the dock on short screens', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 600 })
    const dockTop = (await dock(page).boundingBox())!.y
    for (const id of ['finder', 'about', 'services', 'gallery'] as const) {
      await dockItem(page, id).click()
      await settle(page)
      const { y, height } = await box(page, id)
      expect(y, id).toBeGreaterThanOrEqual(46)
      expect(y + height, id).toBeLessThanOrEqual(dockTop)
    }
    // The tallest window, opened last in the cascade.
    for (const id of ['finder', 'about'] as const) await win(page, id).getByRole('button', { name: 'Close', exact: true }).dispatchEvent('click')
    await dockItem(page, 'work').click()
    await win(page, 'gallery').getByRole('button', { name: 'Full Archive ↗' }).dispatchEvent('click')
    await settle(page)
    const archive = await box(page, 'gallery-archive')
    expect(archive.y + archive.height).toBeLessThanOrEqual(dockTop)
  })

  test('arrow keys move through a context menu', async ({ page }) => {
    await page.evaluate(() => Object.defineProperty(navigator, 'share', { value: undefined }))
    await page.mouse.click(700, 760, { button: 'right' })
    await expect(page.getByRole('menuitem', { name: 'Open Finder' })).toBeFocused()
    await page.keyboard.press('ArrowDown')
    await expect(page.getByRole('menuitem', { name: /Spotlight Search/ })).toBeFocused()
    await page.keyboard.press('ArrowUp')
    await page.keyboard.press('ArrowUp')
    await expect(page.getByRole('menuitem', { name: /Share UNGEN OS/ })).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('dialog', { name: 'Share UNGEN OS' })).toBeVisible()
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
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('http://localhost:4173/')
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
    await page.goto('/?app=briefs')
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

  test('the sample idea in UNGEN AI is fully visible on narrow phones', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 })
    await page.goto('/?app=ungen-ai')
    const hidden = await page.getByLabel('Your idea').evaluate(el => el.scrollHeight - el.clientHeight)
    expect(hidden).toBeLessThanOrEqual(0)
  })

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

test.describe('arranging folders', () => {
  test.use({ viewport: { width: 1440, height: 900 } })
  test.beforeEach(({ page }) => page.goto('/'))

  type Spots = Record<string, [number, number]>
  const spots = (page: Page): Promise<Spots> =>
    page.locator('.sticker-folder').evaluateAll(els => Object.fromEntries(els.map(el => [el.querySelector('.sf-label')!.textContent, [Math.round((el as HTMLElement).offsetLeft), Math.round((el as HTMLElement).offsetTop)]])))
  const drag = async (page: Page, name: string, dx: number, dy: number) => {
    const { x, y } = (await folder(page, name).boundingBox())!
    await page.mouse.move(x + 60, y + 50)
    await page.mouse.down()
    await page.mouse.move(x + 60 + dx, y + 50 + dy, { steps: 5 })
    await page.mouse.up()
  }
  const expectTidy = async (page: Page) => {
    const all = Object.entries(await spots(page))
    const { width, height } = await page.locator('.hotspot-layer').evaluate(el => ({ width: el.clientWidth, height: el.scrollHeight }))
    for (const [i, [name, [x, y]]] of all.entries()) {
      expect(x >= 0 && y >= 0 && x + 122 <= width + 1 && y + 122 <= height + 1, `${name} is on the desktop`).toBe(true)
      for (const [other, [ox, oy]] of all.slice(i + 1)) expect(Math.abs(x - ox) >= 107 || Math.abs(y - oy) >= 109, `${name} and ${other} apart`).toBe(true)
    }
  }

  test('every folder moves on its own, without opening, and stays after a refresh', async ({ page }) => {
    let expected = await spots(page)
    expect(Object.keys(expected)).toHaveLength(11)
    for (const name of Object.keys(expected)) {
      await drag(page, name, 14, 22)
      expected = { ...expected, [name]: [expected[name][0] + 14, expected[name][1] + 22] }
      expect(await spots(page), name).toEqual(expected)
    }
    await expect(page.locator('.os-window')).toHaveCount(0)
    await drag(page, 'Work', -120, -150)
    await drag(page, 'Work', 60, 20)
    expected.Work = [expected.Work[0] - 60, expected.Work[1] - 130]
    expect(await spots(page)).toEqual(expected)
    await folder(page, 'Work').dblclick()
    await win(page, 'work').getByRole('button', { name: 'Close', exact: true }).click()
    await page.reload()
    await expect(folder(page, 'Work')).toBeVisible()
    expect(await spots(page)).toEqual(expected)
  })

  test('folders stay clear of the edges, menu bar and dock', async ({ page }) => {
    for (const [dx, dy, x, y] of [[-3000, 3000, 0, 710], [3000, 3000, 1318, 710], [3000, -3000, 1318, 36]]) {
      await drag(page, 'Work', dx, dy)
      const at = (await folder(page, 'Work').boundingBox())!
      expect([Math.round(at.x), Math.round(at.y)]).toEqual([x, y])
    }
  })

  test('a folder dropped on another settles beside it', async ({ page }) => {
    const before = await spots(page)
    await drag(page, 'Work', before.Contact[0] - before.Work[0] + 20, before.Contact[1] - before.Work[1] - 10)
    const { Work, ...others } = await spots(page)
    const { Work: from, ...unmoved } = before
    expect(others).toEqual(unmoved)
    expect(Work).not.toEqual(from)
    expect(Math.hypot(Work[0] - before.Contact[0], Work[1] - before.Contact[1])).toBeLessThan(150)
    await expectTidy(page)
  })

  test('dragging shows a lifted state, then hover works again', async ({ page }) => {
    const { x, y } = (await folder(page, 'Media').boundingBox())!
    await page.mouse.move(x + 60, y + 50)
    await page.mouse.down()
    await page.mouse.move(x + 90, y + 70, { steps: 3 })
    await expect(folder(page, 'Media')).toHaveClass(/is-dragging/)
    await page.mouse.up()
    await expect(folder(page, 'Media')).not.toHaveClass(/is-dragging/)
    await expect(folder(page, 'Media').locator('.hotspot-label')).toHaveCSS('opacity', '1')
  })

  test('an arrangement adapts to other screen sizes and comes back exactly', async ({ page }) => {
    await drag(page, 'Eye', 1100, 500)
    await drag(page, 'Contact', -600, 100)
    await drag(page, 'Media', -300, 160)
    const arranged = await spots(page)
    for (const [width, height] of [[1024, 768], [768, 1024], [390, 844], [320, 568], [844, 390], [2560, 1440]]) {
      await page.setViewportSize({ width, height })
      await expect(page.locator('.hotspot-layer')).toHaveJSProperty('clientWidth', width)
      await expectTidy(page)
    }
    await page.setViewportSize({ width: 1440, height: 900 })
    await expect.poll(() => spots(page)).toEqual(arranged)
  })

  test('moving a folder on a small screen leaves the others alone after a refresh', async ({ page }) => {
    await drag(page, 'Eye', 1100, 500)
    await page.setViewportSize({ width: 768, height: 1024 })
    await expect(page.locator('.hotspot-layer')).toHaveJSProperty('clientWidth', 768)
    const { Strategy: _, ...before } = await spots(page)
    await drag(page, 'Strategy', -90, 480)
    const { Strategy, ...after } = await spots(page)
    expect(after).toEqual(before)
    await page.reload()
    await expect(folder(page, 'Strategy')).toBeVisible()
    expect(await spots(page)).toEqual({ ...before, Strategy })
  })

  test('Reset Desktop Arrangement restores the defaults and clears the saved one', async ({ page }) => {
    const original = await spots(page)
    await drag(page, 'Work', 100, 80)
    await drag(page, 'Eye', 0, 90)
    expect(await spots(page)).not.toEqual(original)
    await page.mouse.click(1435, 895, { button: 'right' })
    const menu = (await page.getByRole('menu').boundingBox())!
    expect(menu.y + menu.height).toBeLessThanOrEqual(900)
    await page.getByRole('menuitem', { name: 'Reset Desktop Arrangement' }).click()
    expect(await spots(page)).toEqual(original)
    expect(await page.evaluate(() => localStorage.length)).toBe(0)
    await page.reload()
    await expect(folder(page, 'Work')).toBeVisible()
    expect(await spots(page)).toEqual(original)
  })

  test('damaged saved data falls back to the defaults', async ({ page }) => {
    const original = await spots(page)
    for (const data of ['not json', 'null', '{"tv":{"x":"a","y":9},"gone":{"x":0,"y":0}}']) {
      await page.evaluate(value => localStorage.setItem('ungen-os:folder-positions', value), data)
      await page.reload()
      await expect(folder(page, 'Work')).toBeVisible()
      expect(await spots(page)).toEqual(original)
    }
  })

  for (const [name, viewport, hold] of [['phone', PHONE, 0], ['tablet', { width: 768, height: 1024 }, 0], ['landscape phone', { width: 844, height: 390 }, 400]] as const) {
    test.describe(name, () => {
      test.use({ viewport, hasTouch: true, isMobile: true })

      test(`folders can be dragged by touch: ${name}`, async ({ page }) => {
        const cdp = await page.context().newCDPSession(page)
        const swipe = async (from: { x: number; y: number }, dx: number, dy: number, wait: number) => {
          const at = (n: number) => [{ x: from.x + (dx * n) / 6, y: from.y + (dy * n) / 6 }]
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: at(0) })
          await page.waitForTimeout(wait)
          for (let n = 1; n <= 6; n++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: at(n) })
          await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
        }
        const centre = async (id: string) => {
          const b = (await folder(page, id).boundingBox())!
          return { x: b.x + b.width / 2, y: b.y + 50 }
        }
        const layer = page.locator('.hotspot-layer')
        const before = await spots(page)
        if (hold) {
          await swipe(await centre('Production'), 0, -90, 0)
          await expect.poll(() => layer.evaluate(el => el.scrollTop)).toBeGreaterThan(20)
          expect(await spots(page)).toEqual(before)
        }
        const start = await centre('Marketing')
        const scrolled = await layer.evaluate(el => el.scrollTop)
        await swipe(start, 130, hold ? -6 : 90, hold)
        const { Marketing, ...others } = await spots(page)
        const { Marketing: from, ...unmoved } = before
        expect(others).toEqual(unmoved)
        expect(Marketing[0] - from[0]).toBeGreaterThan(80)
        expect(await layer.evaluate(el => el.scrollTop)).toBe(scrolled)
        await expect(page.locator('.mobile-panel, .os-window')).toHaveCount(0)
        await page.reload()
        await expect(folder(page, 'Marketing')).toBeVisible()
        expect((await spots(page)).Marketing).toEqual(Marketing)
      })
    })
  }
})
