import {test as base} from '@playwright/test'
import {login} from '../pages/login'
import logindata from '../testData/lead.json'

export let test = base.extend({
    loginfixture:async ({page},use) => {
        let signin = await new login(page)
        await signin.launch('/')
        await signin.operations(logindata.username,logindata.password)
        use(signin)
    }
})