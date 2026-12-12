import {browser} from '@wdio/globals';
import {MobileActions} from '../../framework/actions/mobile-actions.js';
export class ExamplePage {
 private actions=new MobileActions();
 async open(){await browser.url('https://example.com');}
 async heading(){return this.actions.text(['h1']);}
}
