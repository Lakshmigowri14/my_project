import testdata from '../../../testData/lead.json'
import {organization, pomdata} from '../../../pages/organization'
import orgadata from '../../../testData/organization.json'
import {test} from '../../../fixtures/loginfixture'


/*test('organisations',async ({page}) => {
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill('admin')
    await page.locator('//input[@name="user_password"]').fill('admin')
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Organizations'}).click()
    await page.locator('//img[@src="themes/softed/images/btnL3Add.gif"]').click()
    await page.locator('//input[@name="accountname"]').fill('Qspiders')
    await page.locator('//select[@name="industry"]').selectOption({value:'Engineering'})
    await page.locator('//input[@name="emailoptout"]').check()
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()

})

test('organisations JSON',async ({page}) => {
    test.slow()
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(testdata.username)
    await page.locator('//input[@name="user_password"]').fill(testdata.password)
    await page.getByRole('button',{name:'Login'}).click()
    await page.getByRole('link',{name:'Organizations'}).click()
    await page.locator('//img[@src="themes/softed/images/btnL3Add.gif"]').click()
    await page.locator('//input[@name="accountname"]').fill('Qspiders')
    await page.locator('//select[@name="industry"]').selectOption({value:'Engineering'})
    await page.locator('//input[@name="emailoptout"]').check()
    await page.locator('//input[@name="assigntype"]').first().check()
    await page.locator('//input[@title="Save [Alt+S]"]').first().click()

})*/

test('organization pom',async ({loginfixture}) => {
    test.slow()
    let login = new organization(loginfixture)
    await login.launch('/')
    await login.operations(testdata.username,testdata.password,orgadata.OrganizationName,orgadata.Website,orgadata.TickerSymbol,orgadata.Employees,orgadata.OtherEmail)
})