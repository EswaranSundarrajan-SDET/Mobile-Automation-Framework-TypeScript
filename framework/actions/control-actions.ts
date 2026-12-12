import {MobileActions} from './mobile-actions.js';
import {DeviceActions} from './device-actions.js';
export class ControlActions {
 constructor(private readonly actions=new MobileActions(),private readonly device=new DeviceActions()){}
 // Supply the platform-specific state attribute and expected value.
 async setToggle(selectors:string[],desired:boolean,attribute='checked'){
  const read=async()=>{const value=await this.actions.attribute(selectors,attribute);if(!['true','false','1','0'].includes(value??''))throw Error('Unsupported toggle state: '+value);return value==='true'||value==='1';};
  if(await read()!==desired)await this.actions.tap(selectors);
  if(await read()!==desired)throw Error('Toggle did not reach requested state');
 }
 async choosePickerOption(picker:string[],option:string[]){await this.actions.tap(picker);await this.actions.tap(option);}
 // Reset only when explicitly requested; this deletes Android application data.
 async resetAndroidApp(appId:string){await this.device.command('clearApp',{appId});}
}
