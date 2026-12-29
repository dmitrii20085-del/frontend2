import { expect, test } from '@playwright/test'

test('Добавление расхода, фильтрация и удаление', async ({ page }) => {
  let rows: unknown[] = []
  await page.route('**/api/transactions**', async (route) => {
    const request = route.request()
    if (request.method() === 'POST') rows = [{ ...request.postDataJSON(), id: 1 }]
    if (request.method() === 'DELETE') rows = []
    await route.fulfill({ json: rows })
  })
  await page.goto('/')
  await expect(page.getByText('Нет операций')).toBeVisible()
  await page.getByText('Добавить операцию', { exact: false }).click()
  await page.getByLabel('Название').fill('Ланч')
  await page.getByLabel('Сумма').fill('250,50')
  await page.getByLabel('Категория').selectOption('Кафе')
  await page.getByText('Сохранить').click()
  await expect(page.locator('.row')).toContainText('Ланч')
  await expect(page.locator('.summary').first()).toContainText('-250,5')
  await page.getByLabel('Фильтр операций').selectOption('Доходы')
  await page.getByText('Аналитика').click()
  await expect(page.locator('.legend')).toContainText('Кафе')
  await page.goBack()
  await expect(page.getByText('Нет операций')).toBeVisible()
  await page.getByLabel('Фильтр операций').selectOption('Все')
  await page.getByLabel('Удалить Ланч').click()
  await expect(page.getByText('Нет операций')).toBeVisible()
})

test('Повтор после ошибки загрузки', async ({ page }) => {
  let failed = false
  await page.route('**/api/transactions', async (route) => {
    if (failed) return route.fulfill({ json: [] })
    failed = true
    await route.fulfill({ status: 500, json: { message: 'Не удалось прочитать операции' } })
  })
  await page.goto('/')
  await expect(page.getByRole('alert')).toContainText('Не удалось прочитать')
  await page.getByText('Повторить').click()
  await expect(page.getByText('Нет операций')).toBeVisible()
})
