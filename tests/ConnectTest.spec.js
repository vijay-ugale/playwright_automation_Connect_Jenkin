import { test, expect } from '@playwright/test';
import { POManager } from '../pageobject/POManager';

test('Connect Page Test',async({page})=>{
    const poManager=new POManager(page);
    const connectPage=poManager.getConnectPage();
    await connectPage.goTo();
    await expect(page).toHaveTitle(/Connect/);

    await connectPage.clickOnSignInButton();
    
    await connectPage.enterUsername();
    await connectPage.enterPassword();
    await connectPage.loginButton();

    await connectPage.clickOnStartNewMeeting();

    await connectPage.meetingTitle('Weekly status meeting');
    await connectPage.startDate();
    await connectPage.chooseStartDate();
    await connectPage.startTime()
    await connectPage.chooseEndDate();
    await connectPage.meetingInvitees();
    await connectPage.clickOnScheduleMeeting()


    await page.pause();    
})  