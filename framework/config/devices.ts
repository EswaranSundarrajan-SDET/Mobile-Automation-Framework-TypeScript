type Device={name:string;udid?:string;platformVersion?:string;systemPort?:number;wdaLocalPort?:number};
export function deviceConfig(){
 const ios=process.env.PLATFORM?.toLowerCase()==='ios',cloud=process.env.PROVIDER||'local';
 if(process.env.PLATFORM&&!['android','ios'].includes(process.env.PLATFORM.toLowerCase()))throw Error('Unsupported platform');
 if(cloud!=='local'&&(!process.env.CLOUD_USER||!process.env.CLOUD_KEY))throw Error('Cloud credentials required');
 if(!['local','browserstack','lambdatest'].includes(cloud))throw new Error('Unsupported provider');
 const devices:Device[]=process.env.DEVICES_JSON?JSON.parse(process.env.DEVICES_JSON):[{name:process.env.DEVICE_NAME||(ios?'iPhone 16':'Android Emulator'),udid:process.env.UDID}];
 if(!Array.isArray(devices)||!devices.length)throw new Error('At least one device required');
 if(cloud==='local'&&devices.length>1&& (devices.some(d=>!d.udid)||new Set(devices.map(d=>d.udid)).size!==devices.length))throw new Error('Independent unique UDIDs required');
 if(devices.some(d=>!d.name?.trim()))throw Error('Device name required');
 if(cloud==='local'){const ports=devices.map((d,i)=>ios?d.wdaLocalPort??8100+i:d.systemPort??8200+i);if(new Set(ports).size!==ports.length||ports.some(p=>!Number.isInteger(p)||p<1024||p>65535))throw Error('Unique valid device ports required');}
 const caps=devices.map((d,i)=>({platformName:ios?'iOS':'Android',maxInstances:1,'appium:automationName':ios?'XCUITest':'UiAutomator2','appium:deviceName':d.name,...(d.platformVersion?{'appium:platformVersion':d.platformVersion}:{}),...(d.udid?{'appium:udid':d.udid}:{}),...(cloud==='local'?(ios?{'appium:wdaLocalPort':d.wdaLocalPort??8100+i}:{'appium:systemPort':d.systemPort??8200+i,'appium:chromedriverPort':9515+i}):{}),...(process.env.APP?{'appium:app':process.env.APP}:{browserName:ios?'Safari':'Chrome'}),...(cloud==='browserstack'?{'bstack:options':{projectName:'Mobile Automation',buildName:process.env.GITHUB_RUN_ID||'local'}}:cloud==='lambdatest'?{'lt:options':{build:process.env.GITHUB_RUN_ID||'local',isRealMobile:true}}:{})}));
 return {cap:caps[0],caps,cloud};
}
