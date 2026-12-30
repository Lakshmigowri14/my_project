import {expect, test} from '@playwright/test'
test('leads',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Products'}).click()
    await page.locator('//img[@title="Create Product..."]').click()
    await page.locator('//input[@name="productname"]').fill('iphone')
    await page.locator('//input[@name="discontinued"]').check()
    await page.locator('//input[@name="sales_start_date"]').fill('2025-12-23')
    await page.locator('//select[@name="productcategory"]').selectOption({value:'Software'})
    await page.locator('//input[@name="sales_end_date"]').fill('2026-12-20')
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()

})