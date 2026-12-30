import {test} from '@playwright/test'
import excel from 'exceljs'
import logindata from '../../../testData/lead.json'
import path from 'node:path'

test('Create multiple leades using Excel',async ({page}) => {
    test.setTimeout(120000)
    await page.goto('http://localhost:8888/')

    await page.locator('//input[@name="user_name"]').fill(logindata.username)
    await page.locator('//input[@name="user_password"]').fill(logindata.password)

    await page.locator('//input[@id="submitButton"]').click()


    let book = new excel.Workbook();

await book.xlsx.readFile(path.join(__dirname, '../../../testData/CRM.xlsx'));

let sheet = book.getWorksheet('Sheet1');


    let leads =[]

    for(let row=2;row<=sheet.rowCount;row++)
    {
        let firstname = sheet.getRow(row).getCell(1).value
        let lastname = sheet.getRow(row).getCell(2).value
        let company = sheet.getRow(row).getCell(3).value

        leads.push({
            firstname,
            lastname,
            company
        })
    }
    console.log(leads);

    for(let lead of leads){
        console.log('creating leads',lead.firstname);
        await page.getByRole('link',{name:'LEADS'}).first().click()
    await page.getByAltText('Create Lead...').click()

    await page.locator('//input[@name="firstname"]').fill(lead.firstname)
    await page.locator('//input[@name="lastname"]').fill(lead.lastname)
    await page.locator('//input[@name="company"]').fill(lead.company)

    await page.getByRole('button',{name:'Save'}).first().click()
    }
    
})