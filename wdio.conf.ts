import {browser} from '@wdio/globals';
import {deviceConfig} from './framework/config/devices.js';
import HtmlReporter from './framework/reporting/html-reporter.js';
import {Session} from './framework/drivers/session.js';
import {captureFailure} from './automation-tests/hooks/test-hooks.js';
import {recordStep,finishReport} from './framework/reporting/run-report.js';
import {randomUUID} from 'node:crypto';
import {log} from './framework/utilities/logger.js';
const {caps,cloud}=deviceConfig();
const remote=cloud==='browserstack'||cloud==='lambdatest';
export const config: WebdriverIO.Config = {
 runner:'local', specs:['./automation-tests/features/**/*.feature'], maxInstances:Number(process.env.MAX_INSTANCES||caps.length),
 hostname:cloud==='browserstack'?'hub-cloud.browserstack.com':cloud==='lambdatest'?'mobile-hub.lambdatest.com':'127.0.0.1',
 port:remote?443:4723, protocol:remote?'https':'http', path:remote?'/wd/hub':'/',
 ...(remote?{user:process.env.CLOUD_USER,key:process.env.CLOUD_KEY}:{}),
 capabilities:caps, framework:'cucumber', reporters:[[HtmlReporter,{}]],
 cucumberOpts:{require:['./automation-tests/step-definitions/**/*.ts'],timeout:60000,tags:process.env.TAGS||'@web'},
 connectionRetryCount:0, connectionRetryTimeout:420000, waitforTimeout:10000,
 onPrepare:()=>{process.env.MOBILE_RUN_ID=randomUUID();},
 onComplete:(exitCode)=>{if(process.env.MOBILE_RUN_ID)finishReport(process.env.MOBILE_RUN_ID,exitCode);},
 before:async()=>{await Session.initialize();},
 afterStep:async(step,_scenario,result)=>{log('bdd-step',{passed:result.passed});let screenshot:string|undefined;if(!result.passed){await captureFailure().catch(console.error);screenshot=await browser.takeScreenshot().catch(()=>undefined);}if(process.env.MOBILE_RUN_ID)recordStep(process.env.MOBILE_RUN_ID,{name:step.text,status:result.passed?'PASS':result.error?'FAIL':'SKIP',duration:Number(result.duration)||0,error:result.error,screenshot,device:process.env.DEVICE_NAME||process.env.PLATFORM||'Android'});}
};
