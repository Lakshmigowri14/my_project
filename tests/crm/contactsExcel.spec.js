import {test} from '@playwright/test'
import login from '../../testData/lead.json'
import excel from 'exceljs'
import { execFile } from 'node:child_process'
import path from 'node:path'

test('Contacts Excel',async ({page}) => {
    test.setTimeout(120000)
    await page.goto('http://localhost:8888/')
    await page.locator('//input[@name="user_name"]').fill(login.username)
    await page.locator('//input[@name="user_password"]').fill(login.password)
    await page.locator('//input[@id="submitButton"]').click()

    

    let book = new excel.Workbook();
    await book.xlsx.readFile(path.join(__dirname, '../../testData/CRM.xlsx'))
    let sheet=book.getWorksheet('Contacts');
    let contacts = []

    for(let row=2;row<=sheet.rowCount;row++)
    {
        let firstname=sheet.getRow(row).getCell(1).value
        let lastname=sheet.getRow(row).getCell(2).value
        // let OrganizationName=sheet.getRow(row).getCell(3).value
        let title=sheet.getRow(row).getCell(4).value
        let department=sheet.getRow(row).getCell(5).toString()
        let email=sheet.getRow(row).getCell(6).toString()

        contacts.push({
            firstname,
            lastname,
            // OrganizationName,
            title,
            department,
            email
        })
    }
    console.log(contacts);
    for(let contact of contacts){
        console.log('Creating Contacts',contact.firstname);

        await page.getByRole('link',{name:'CONTACTS'}).first().click()
        await page.getByAltText('Create Contact...').click() 

        await page.locator('//input[@name="firstname"]').fill(contact.firstname)
        await page.locator('//input[@name="lastname"]').fill(contact.lastname)
        // await page.locator('//input[@name="account_name"]').fill(contact.OrganizationName)
        await page.locator('//input[@name="title"]').fill(contact.title)
        await page.locator('//input[@id="department"]').fill(contact.department)
        await page.locator('//input[@name="email"]').fill(contact.email)

        await page.locator('//input[@title="Save [Alt+S]"]').first().click()
    }
    
})