import {expect, test} from '@playwright/test'
import testdata from '../../../testData/lead.json'
import logindata from '../../../testData/login.json'
import {login} from '../../../pages/login'                                                                                                         
import { Leads } from '../../../pages/leads'

test('Leads module',async({page})=>{
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('img',{name:'Create Lead...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill('Desam')
    await page.locator('//input[@name="lastname"]').fill('Lakshmi Gowri')
    await page.locator('//input[@name="company"]').fill('TestYantra')
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.getByRole('button',{name:'  Save  '}).first().click()
    await expect(page.locator('//span[@class="dvHeaderText"]')).toContainText('Lakshmi Gowri')

    // await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    // await page.locator('//a[text()="Sign Out"]').click()
})

test('Leads module1',async({page})=>{
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(testdata.username)
    await page.locator('//input[@name="user_password"]').fill(testdata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Leads'}).click()
    await page.getByRole('img',{name:'Create Lead...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({index:1})
    await page.locator('//input[@name="firstname"]').fill(logindata.firstname)
    await page.locator('//input[@name="lastname"]').fill(logindata.lastname)
    await page.locator('//input[@name="company"]').fill(logindata.companyname)
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.getByRole('button',{name:'  Save  '}).first().click()
    await expect(page.locator('//span[@class="dvHeaderText"]')).toContainText(logindata.lastname)

    // await page.locator('//img[@src="themes/softed/images/user.PNG"]').hover()
    // await page.locator('//a[text()="Sign Out"]').click()
})

test.only('leadPom',async ({page}) => {
    test.slow()
    let signin = new Leads(page)
    await signin.launch('/')
    await signin.operations(testdata.username,testdata.password,logindata.firstname,logindata.lastname,logindata.companyname)
})