import {Given,Then} from '@wdio/cucumber-framework';
import {browser} from '@wdio/globals';
import {MobileActions} from '../../framework/actions/mobile-actions.js';
Given('I switch to the native application',async()=>{await browser.switchContext('NATIVE_APP');});
Given('I switch to the application webview',async()=>{let context='';await browser.waitUntil(async()=>{const contexts=await browser.getContexts();context=contexts.find(c=>typeof c==='string'&&c.startsWith('WEBVIEW')) as string||'';return !!context;},{timeout:30000});await browser.switchContext(context);});
async function check(key:string){const selector=process.env[key];if(!selector)throw new Error('Configure '+key);await new MobileActions().find([selector]);}
Then('the configured native element is visible',async()=>check('NATIVE_SELECTOR'));
Then('the configured webview element is visible',async()=>check('WEBVIEW_SELECTOR'));
