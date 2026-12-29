import { expect, test } from '@playwright/test'

test('Создание и изменение лимита для кафе', async ({ page }) => {
  const spent = 85000
  let amount = 0
  await page.route('**/api/transactions', (route) =>
    route.fulfill({ json: [{ id: 1, title: 'Обед', category: 'Кафе', amount: -spent }] }),
  )
  await page.route('**/api/limits', async (route) => {
    if (route.request().method() === 'PUT') {
      const body = route.request().postDataJSON()
      expect(body.category).toBe('Кафе')
      amount = body.amount
      return route.fulfill({ json: body })
    }
    await route.fulfill({
      json: amount ? [{ category: 'Кафе', amount, remaining: amount - spent }] : [],
    })
  })
  await page.goto('/limits')
  await expect(page.getByText('Лимиты пока не заданы')).toBeVisible()
  await page.getByLabel('Категория расходов').selectOption('Кафе')
  const input = page.getByLabel('Лимит, ₽')
  await input.fill('1000')
  await page.getByText('Сохранить лимит').click()
  await expect(page.locator('article')).toContainText('Осталось 150 ₽')
  await input.fill('800')
  await page.getByText('Сохранить лимит').click()
  await expect(page.locator('article')).toHaveCount(1)
  await expect(page.locator('article')).toContainText('Перерасход 50 ₽')
})
