import {browser} from '@wdio/globals';
import {deviceConfig} from './framework/config/devices.js';
import HtmlReporter from './framework/reporting/html-reporter.js';
import {mkdirSync} from 'node:fs';
import {randomUUID} from 'node:crypto';
const {cap,cloud}=deviceConfig();
const remote=cloud==='browserstack'||cloud==='lambdatest';
export const config: WebdriverIO.Config = {
 runner:'local', specs:['./automation-tests/features/**/*.feature'], maxInstances:Number(process.env.MAX_INSTANCES||1),
 hostname:cloud==='browserstack'?'hub-cloud.browserstack.com':cloud==='lambdatest'?'mobile-hub.lambdatest.com':'127.0.0.1',
 port:remote?443:4723, protocol:remote?'https':'http', path:remote?'/wd/hub':'/',
 ...(remote?{user:process.env.CLOUD_USER,key:process.env.CLOUD_KEY}:{}),
 capabilities:[cap], framework:'cucumber', reporters:[[HtmlReporter,{}]],
 cucumberOpts:{require:['./automation-tests/step-definitions/**/*.ts'],timeout:60000},
 connectionRetryCount:2, waitforTimeout:10000,
 before:async()=>{await browser.setTimeout({implicit:0});},
 afterStep:async(_step,_scenario,result)=>{if(!result.passed){mkdirSync('reports/screenshots',{recursive:true});await browser.saveScreenshot('reports/screenshots/'+randomUUID()+'.png').catch(console.error);}}
};
