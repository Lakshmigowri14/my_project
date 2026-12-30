import {expect, test} from '@playwright/test'
import testdata from '../../testData/lead.json'
test('Document',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Documents'}).click()
    await page.locator('//img[@title="Create Document..."]').click()
    await page.locator('//input[@name="notes_title"]').fill('This is a Document')
    await page.locator('//select[@name="folderid"]').selectOption({value:'1'})
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
})

test.only('Document JSON',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(testdata.username)
    await page.locator('//input[@name="user_password"]').fill(testdata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Documents'}).click()
    await page.locator('//img[@title="Create Document..."]').click()
    await page.locator('//input[@name="notes_title"]').fill('This is a Document')
    await page.locator('//select[@name="folderid"]').selectOption({value:'1'})
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()
})