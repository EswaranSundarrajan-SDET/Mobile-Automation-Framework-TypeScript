import {browser,$} from '@wdio/globals';
import {execute} from '../exceptions/automation-error.js';
import {retry} from '../utilities/retry.js';
import {MobileGestures} from '../gestures/mobile-gestures.js';
import {validateLocators} from '../utilities/locator-policy.js';
import {log} from '../utilities/logger.js';
const transient=(e:unknown)=>e instanceof Error && /stale element|no such element/i.test(e.message);
export class MobileActions {
 async find(selectors:string[],timeout=5000){
  for(const [index,selector] of validateLocators(selectors).entries()){const element=$(selector);try{await element.waitForDisplayed({timeout});if(index>0)log('fallback-locator',{index});return element;}catch(e){if(!(e instanceof Error)||!/timeout|still not displayed|not found|no such element|stale element/i.test(e.message))throw e;}}
  throw new Error('No visible locator: '+selectors.join(', '));
 }
 private async read<T>(name:string,s:string[],fn:(e:Awaited<ReturnType<MobileActions['find']>>)=>Promise<T>){return execute(name,()=>retry(async()=>fn(await this.find(s)),transient));}
 async tap(s:string[]){await execute('tap',async()=>{await (await this.find(s)).click();});}
 async type(s:string[],v:string){await execute('type',async()=>{await (await this.find(s)).setValue(v);});}
 async clear(s:string[]){await execute('clear',async()=>{await (await this.find(s)).clearValue();});}
 async text(s:string[]){return this.read('text',s,e=>e.getText());}
 async attribute(s:string[],name:string){return this.read('attribute',s,e=>e.getAttribute(name));}
 async enabled(s:string[]){return this.read('enabled',s,e=>e.isEnabled());}
 async selected(s:string[]){return this.read('selected',s,e=>e.isSelected());}
 async visible(s:string[]){for(const selector of s){if(await $(selector).isDisplayed())return true;}return false;}
 async selectWebOption(s:string[],value:string){await execute('select option',async()=>{await (await this.find(s)).selectByVisibleText(value);});}
 async scrollUntilVisible(s:string[],max=5){for(let i=0;i<=max;i++){if(await this.visible(s))return this.find(s);if(i<max)await new MobileGestures().scroll('up');}throw new Error('Element not visible after scrolling');}
 async swipe(x:number,y:number,toX:number,toY:number){await new MobileGestures().swipe(x,y,toX,toY);}
 async mobileCommand(command:string,args:Record<string,unknown>){return browser.execute('mobile: '+command,args);}
 async switchContext(name:string){await browser.switchContext(name);}
}
