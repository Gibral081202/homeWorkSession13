export class HomePage {
    get burgerMenu() { return '~test-Menu' } 
    get logoutButton() { return '~test-LOGOUT' }
    get sortButton() { return '~test-Modal Selector Button' }
    get sortZtoA() { return 'android=new UiSelector().text("Name (Z to A)")' } 
    get addToCartButton() { return '~test-ADD TO CART' }
}

export default new HomePage()