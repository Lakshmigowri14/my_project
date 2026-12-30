import {test} from '@playwright/test'
import testdata from '../../testData/lead.json'
import logindata from '../../testData/login.json'
test('contacts',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Contacts'}).click()
    await page.getByRole('img',{name:'Create Contact...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({value:'Ms.'})
    await page.locator('//input[@name="firstname"]').fill('asdfghjk')
    await page.locator('//input[@name="lastname"]').fill('qwertyui')

    let [popup] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator('(//img[@src="themes/softed/images/select.gif"])[1]').click()
    ])
    await popup.locator('//select[@name="search_field"]').selectOption({value:'website'})
    
    await page.locator('//select[@name="leadsource"]').selectOption({value:'Employee'})
    await page.locator('//input[@name="reference"]').check()
})


test.only('contacts JSON',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(testdata.username)
    await page.locator('//input[@name="user_password"]').fill(testdata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Contacts'}).click()
    await page.getByRole('img',{name:'Create Contact...'}).click()
    await page.locator('//select[@name="salutationtype"]').selectOption({index:0})
    await page.locator('//input[@name="firstname"]').fill(logindata.firstname)
    await page.locator('//input[@name="lastname"]').fill(logindata.lastname)

    let [popup] =await Promise.all([
        page.waitForEvent('popup'),
        page.locator('(//img[@src="themes/softed/images/select.gif"])[1]').click()
    ])
    await popup.locator('//select[@name="search_field"]').selectOption({value:'website'})
    
    await page.locator('//select[@name="leadsource"]').selectOption({value:'Employee'})
    await page.locator('//input[@name="reference"]').check()
})