import { expect } from '@wdio/globals'
import loginAction from '../actions/login.action.js'
import homeAction from '../actions/home.action.js'
import appHelper from '../../utils/app.helper.js'
import credentials from '../test_data/credentials.js'

describe('Swag Labs App - Advanced Scenarios', () => {
    beforeEach(async () => {
        await appHelper.launch()
    })

    afterEach(async function() {
        if (this.currentTest?.state === "failed") {
            const fileName = this.currentTest.title.replace(/\s+/g, '_');
            await driver.saveScreenshot(`./reports/screenshots/${fileName}.png`)
        }
        await appHelper.reset() 
    })

    after(async () => {
        await appHelper.close()
    })
    it('should show error on failed login', async () => {
        await loginAction.login(credentials.locked_user.username, credentials.locked_user.password)
        const isLoginPage = await loginAction.isOnLoginPage()
        await expect(isLoginPage).toBe(true)
    })
    it('should success login', async () => {
        await loginAction.login(credentials.standard_user.username, credentials.standard_user.password)
        const isProductsVisible = await loginAction.waitForProducts()
        await expect(isProductsVisible).toBe(true)
    })
    it('should sort product Z to A', async () => {
        await loginAction.login(credentials.standard_user.username, credentials.standard_user.password)
        await homeAction.sortProducts()
    })
    it('should logout successfully', async () => {
        await loginAction.login(credentials.standard_user.username, credentials.standard_user.password)
        await homeAction.tapBurgerMenu()
        await homeAction.tapLogout()
        
        const isLoginPage = await loginAction.isOnLoginPage()
        await expect(isLoginPage).toBe(true)
    })
})