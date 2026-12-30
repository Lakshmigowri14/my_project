import {test} from '@playwright/test'
import excel from 'exceljs'
import login from '../../../testData/lead.json'

test('Organization',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.locator('//input[@id="submitButton"]').click()

    await page.getByRole('link',{name:'Organizations'}).click()
    await page.getByAltText('Create Organization...').click()
    await page.locator('//input[@name="accountname"]').fill('Qspiders')
})