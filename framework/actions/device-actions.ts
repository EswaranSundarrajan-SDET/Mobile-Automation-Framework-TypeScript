import {browser} from '@wdio/globals';
import {execute} from '../exceptions/automation-error.js';
// Commands are platform/driver dependent. Unsupported commands surface their original error.
export class DeviceActions {
 command(name:string,args:Record<string,unknown>={}){return execute(name,async()=>browser.execute('mobile: '+name,args));}
 async back(){await execute('back',async()=>{await browser.back();});}
 async hideKeyboard(){await execute('hide keyboard',async()=>{await browser.hideKeyboard();});}
 async acceptAlert(){await execute('accept alert',async()=>{await browser.acceptAlert();});}
 async dismissAlert(){await execute('dismiss alert',async()=>{await browser.dismissAlert();});}
 async alertText(){return browser.getAlertText();}
 async install(appPath:string){return this.command('installApp',{appPath});}
 async activate(id:string,ios=false){return this.command('activateApp',ios?{bundleId:id}:{appId:id});}
 async terminate(id:string,ios=false){return this.command('terminateApp',ios?{bundleId:id}:{appId:id});}
 async background(seconds:number){return this.command('backgroundApp',{seconds});}
 async deepLink(url:string,id:string,ios=false){return this.command('deepLink',ios?{url,bundleId:id}:{url,package:id});}
 async orientation(value:'PORTRAIT'|'LANDSCAPE'){await browser.setOrientation(value);}
 async clipboard(value:string){return this.command('setClipboard',{content:Buffer.from(value).toString('base64'),contentType:'plaintext'});}
 async androidPermissions(appPackage:string,permissions:string[],action:'grant'|'revoke'){return this.command('changePermissions',{appPackage,permissions,action});}
 async androidNetwork(options:Record<string,unknown>){return this.command('setConnectivity',options);}
}
