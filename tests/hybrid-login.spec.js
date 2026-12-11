const {test, expect} = require ('@playwright/test');
const {loginViaApi} = require ('../utils/auth');
const path = require ('path');

test ('', async({page})=>{
    const token = await loginViaApi();

    await page.goto('about:blank');
    await page.addInitScript((token)=>{
        localStorage.setItem('auth_token',token);
    },token);

    const fileUrl = 'file://'+path.resolve(__dirname, '../pages/dashboard.html');
    await page.goto(fileUrl);

    await expect (page.locator('#username')).toHaveText('Hari Prasad');
    await expect (page.locator('#email')).toHaveText('hariprasad@gmail.com');
});