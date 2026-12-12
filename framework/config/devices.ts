// Build capabilities from environment; never store cloud credentials in source.
export function deviceConfig() {
 const ios = process.env.PLATFORM?.toLowerCase() === 'ios';
 const cloud = process.env.PROVIDER || 'local';
 const device = process.env.DEVICE_NAME || (ios ? 'iPhone 16' : 'Android Emulator');
 const cap = { platformName: ios ? 'iOS' : 'Android', 'appium:automationName': ios ? 'XCUITest' : 'UiAutomator2', 'appium:deviceName': device, ...(process.env.UDID ? {'appium:udid':process.env.UDID}:{}), ...(process.env.APP ? {'appium:app':process.env.APP}:{browserName:ios?'Safari':'Chrome'}) };
 return {cap, cloud};
}
