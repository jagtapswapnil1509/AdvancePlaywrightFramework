import {test , expect} from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { createLogger } from '@utils/logger';

const log = createLogger('login.spec');

test.describe('TTA Cart - login',() =>{
    let loginPage:LoginPage;

    test.beforeEach(async ({page})=>{
        loginPage = new LoginPage(page);
        await test.step('Open TTA login page',async ()=>{
            log.info('Opening the login page');
            await loginPage.open();
        });
    });

    test('login with valid credentials @p0',async ({page})=>{

        await test.step('Login as standard user',async()=>{
            log.info('Loggin in as standard user');
            await loginPage.loginAs('standard_user', 'tta_secret');
        });

        await test.step('verify login form no longer show',async ()=>{
            log.info('asserting login form is hidden after login');
            await expect(page.locator('[data-test="login-button"]')).toBeHidden();
        });

    });
    
});