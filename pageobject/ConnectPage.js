

export class ConnectPage {
    constructor(page) {
        this.page = page;

    }

    async goTo() {
        await this.page.goto(process.env.PLAYWRIGHT_BASE_URL);
    }

    async clickOnSignInButton() {
        await this.page.getByText(' Sign in to OLobby ').click();
    }

    async enterUsername() {
        await this.page.locator('#emailInput').fill(process.env.PLAYWRIGHT_USERNAME);
    }

    async enterPassword() {
        await this.page.locator('#password-field').fill(process.env.PLAYWRIGHT_PASSWORD);
    }

    async loginButton() {
        await this.page.locator('#loginbtn').click();
    }

    async clickOnStartNewMeeting() {
        await this.page.getByText('Start New Meeting').click();
    }

    async meetingTitle(meetingTitle) {
        await this.page.locator('#meetingtitle').fill(meetingTitle);
    }

    async startDate() {
        await this.page.locator('#mat-input-1').first().clear();
    }

    async chooseStartDate() {
        await this.page.locator('#mat-input-1').first().fill(process.env.PLAYWRIGHT_START_DATE);
    }

    async startTime() {
        await this.page.getByLabel('Start time', { exact: true }).selectOption({ label: '10:00 am' });
    }

    async chooseEndDate() {
        await this.page.locator('#mat-input-3').fill(process.env.PLAYWRIGHT_END_DATE);
    }


    async meetingInvitees() {

        const invitees = process.env.PLAYWRIGHT_INVITEESNAME
            .split(',')
            .map(email => email.trim())
            .filter(Boolean);

        for (const email of invitees) {

            const searchBox = this.page.locator('#meeting-invitee-search');

            await searchBox.fill(email);

            const suggestion = this.page.getByRole('option', {
                name: new RegExp(email, 'i')
            });

            await suggestion.waitFor({ state: 'visible' });
            await suggestion.click();
        }
    }

    async clickOnScheduleMeeting(){
      await  this.page.getByText("Schedule Meeting").click()
    }

}