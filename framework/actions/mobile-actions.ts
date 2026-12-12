import { browser, $ } from '@wdio/globals';
// Resolve fallback selectors using explicit waits; never retry a completed action.
export class MobileActions {
 async find(selectors: string[], timeout = 5000) {
  for (const selector of selectors) {
   const element = $(selector);
   try { await element.waitForDisplayed({timeout}); return element; }
   catch (error) { if (!(error instanceof Error) || !/timeout|still not displayed|not found|no such element/i.test(error.message)) throw error; }
  }
  throw new Error('No visible locator: '+selectors.join(', '));
 }
 async tap(selectors:string[]) { await (await this.find(selectors)).click(); }
 async type(selectors:string[],value:string) { await (await this.find(selectors)).setValue(value); }
 async text(selectors:string[]) { return (await this.find(selectors)).getText(); }
 async swipe(x1:number,y1:number,x2:number,y2:number) {
  await browser.action('pointer',{parameters:{pointerType:'touch'}}).move({x:x1,y:y1}).down().pause(100).move({x:x2,y:y2,duration:500}).up().perform();
 }
 async mobileCommand(command:string,args:Record<string,unknown>) { return browser.execute('mobile: '+command,args); }
 async switchContext(name:string) { await browser.switchContext(name); }
}
