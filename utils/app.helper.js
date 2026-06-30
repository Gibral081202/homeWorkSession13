class AppHelper {
    async launch() {
        await driver.activateApp('com.swaglabsmobileapp');
    }
    
    async close() {
        await driver.terminateApp('com.swaglabsmobileapp');
    }
    
    async reset() {
        await driver.terminateApp('com.swaglabsmobileapp');
        await driver.execute('mobile: clearApp', { appId: 'com.swaglabsmobileapp' });
        await driver.activateApp('com.swaglabsmobileapp');
    }
}
export default new AppHelper();