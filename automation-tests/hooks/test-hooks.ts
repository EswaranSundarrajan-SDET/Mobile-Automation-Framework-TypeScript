import {browser} from '@wdio/globals';
import {mkdirSync} from 'node:fs';
import {randomUUID} from 'node:crypto';
export async function captureFailure(){mkdirSync('reports/screenshots',{recursive:true});return browser.saveScreenshot('reports/screenshots/'+randomUUID()+'.png');}
