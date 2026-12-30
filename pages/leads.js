export class Leads
{
    #username
    #password
    #loginbtn
    #Leads
    #CreateLead
    #salutationtype
    #firstname
    #lastname
    #company
    #save
    constructor(page){
        this.page=page
        this.#username=page.locator('//input[@name="user_name"]')
        this.#password=page.locator('//input[@name="user_password"]')
        this.#loginbtn=page.locator('//input[@id="submitButton"]')
        this.#Leads=page.getByRole('link',{name:'LEADS'})
        this.#CreateLead=page.locator('//img[@alt="Create Lead..."]')
        this.#salutationtype=page.locator('//select[@name="salutationtype"]').selectOption({index:1})
        this.#firstname=page.locator('//input[@name="firstname"]')
        this.#lastname = page.locator('//input[@name="lastname"]')
        this.#company=page.locator('//input[@name="company"]')
        this.#save=page.locator('//input[@title="Save [Alt+S]"]').first()
    }
    async launch(url){
        await this.page.goto(url)
    }
    async operations(username,password,firstname,lastname,company)
    {
        await this.#username.fill(username)
        await this.#password.fill(password)
        await this.#loginbtn.click()
       await this.#Leads.click()
       await this.#CreateLead.click()
       await this.#salutationtype.click()
       await this.#firstname.fill(firstname)
       await this.#lastname.fill(lastname)
       await this.#company.fill(company)
       await this.#save.click()
    }
}