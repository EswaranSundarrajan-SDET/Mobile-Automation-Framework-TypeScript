import {browser} from '@wdio/globals';
// WebdriverIO owns the session; helpers never create a second driver.
export class Session {
 static async initialize(){await browser.setTimeout({implicit:0});}
 static async contexts(){return browser.getContexts();}
 static async switchTo(name:string){await browser.switchContext(name);}
}
