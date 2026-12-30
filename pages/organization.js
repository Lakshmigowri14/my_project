export class organization{
    #username
    #password
    #loginbtn
    #organization
    #createorganization
    #organizationname
    #website
    #tickersymbol
    #employees
    #otheremail
    #save
    constructor(page){
        this.page=page
        this.#username=page.locator('//input[@name="user_name"]')
        this.#password=page.locator('//input[@name="user_password"]')
        this.#loginbtn=page.locator('//input[@id="submitButton"]')
        this.#organization=page.getByRole('link',{name:'Organizations'})
        this.#createorganization=page.locator('//img[@alt="Create Organization..."]')
        this.#organizationname=page.locator('//input[@name="accountname"]')
        this.#website=page.locator('//input[@name="website"]')
        this.#tickersymbol=page.locator('//input[@id="tickersymbol"]')
        this.#employees=page.locator('//input[@name="employees"]')
        this.#otheremail=page.locator('//input[@id="email2"]')
        this.#save=page.locator('//input[@title="Save [Alt+S]"]').first()
    }
    async launch(url){
        await this.page.goto(url)
    }
    async operations(username,password,OrganizationName,website,tickersymbol,employees,otheremail){
        await this.#username.fill(username)
        await this.#password.fill(password)
        await this.#loginbtn.click()
        await this.#organization.click()
        await this.#createorganization.click()
        await this.#organizationname.fill(OrganizationName)
        await this.#website.fill(website)
        await this.#tickersymbol.fill(tickersymbol)
        await this.#otheremail.fill(otheremail)
        await this.#save.click()
    }
}

