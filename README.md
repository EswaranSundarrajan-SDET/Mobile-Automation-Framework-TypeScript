# Mobile-Automation-Framework-TypeScript

WebdriverIO 9 + Appium + TypeScript + Cucumber. Custom Extent-style HTML reporting, not native ExtentReports or Allure.

## Run
Install Node 22, Android SDK or Xcode, Appium 2 and the appropriate driver. Start Appium, launch a device, then run npm install, npm run typecheck and npm test.

Environment: PLATFORM (android/ios), DEVICE_NAME, UDID, APP (optional native app), PROVIDER (local/browserstack/lambdatest), CLOUD_USER, CLOUD_KEY, MAX_INSTANCES. Cloud-specific options and native application scenarios must be configured for the target application. The included smoke scenario is mobile web only.

## Architecture
Feature -> step definitions -> page object -> mobile actions -> WebdriverIO -> Appium -> device. WebdriverIO owns session lifecycle. Explicit waits and fallback locators are provided; connection retries are configured. Worker reports and screenshots are isolated. Multiple workers require independent devices and capabilities; the default configuration targets one device.

GitHub Actions checks TypeScript on push and provides a manual Android emulator smoke job. Real-device and cloud execution require validation.
