import homePage from '../pageobjects/home.page.js'

export class HomeAction {
    async tapBurgerMenu() {
        const menu = await $(homePage.burgerMenu);
        await menu.waitForDisplayed({ timeout: 5000 });
        await menu.click();
    }
    async tapLogout() {
        const logoutBtn = await $(homePage.logoutButton);
        await logoutBtn.waitForDisplayed({ timeout: 5000 });
        await logoutBtn.click();
    }
    async sortProducts() {
        const sortBtn = await $(homePage.sortButton);
        await sortBtn.waitForDisplayed({ timeout: 5000 });
        await sortBtn.click();
        const zToABtn = await $(homePage.sortZtoA);
        await zToABtn.waitForDisplayed({ timeout: 5000 });
        await zToABtn.click();
    }
    async addToCart(index = 0) {
        const addBtn = await $$(homePage.addToCartButton); 
        if(addBtn.length > index) {
            await addBtn[index].waitForDisplayed({ timeout: 5000 });
            await addBtn[index].click();
        }
    }
}

export default new HomeAction()