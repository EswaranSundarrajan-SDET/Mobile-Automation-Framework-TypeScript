import {browser} from '@wdio/globals';
import {MobileActions} from '../../framework/actions/mobile-actions.js';
export class ExamplePage {
 constructor(private readonly actions=new MobileActions()){}
 async open(url='https://example.com'){await browser.url(url);}
 async heading(){return this.actions.text(['h1']);}
}
