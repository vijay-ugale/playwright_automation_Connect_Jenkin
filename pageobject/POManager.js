import { ConnectPage } from './ConnectPage';

export class POManager {
    constructor(page) {
        this.page = page;
        this.connectPage = new ConnectPage(this.page);

    }

    getConnectPage() {
        return this.connectPage;
    }
}
