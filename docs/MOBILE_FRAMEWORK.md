# Mobile automation framework
## Architecture
```mermaid
flowchart TD
 A[WDIO configuration] --> B[Cucumber feature]
 B --> C[Step definitions]
 C --> D[Page objects]
 D --> E[Mobile actions and gestures]
 E --> F[Appium session]
 F --> G[Android or iOS]
 C --> H[HTML reporter and failure screenshots]
```
Framework modules contain reusable infrastructure; application-specific selectors belong in test page objects.
WebdriverIO manages session creation and teardown. Session helpers expose context switching without creating drivers. MobileGestures provides W3C touch actions and platform-specific commands. AutomationError preserves the original cause. Retry is opt-in for idempotent operations only.
## Execution
Install Node 22 and dependencies, start Appium with the appropriate driver and run npm run typecheck followed by npm test. Set PLATFORM, DEVICE_NAME, UDID, APP and PROVIDER as required. Use independent devices for parallel workers. Cloud capabilities and credentials must be configured for the chosen provider.
## Reporting
Custom Extent-style HTML reports and failure screenshots; no Allure. Reports are worker-isolated.
## Validation
The included scenario targets mobile web. Native and hybrid scenarios need a real application and selectors. Pinch and zoom, cloud execution and multi-device validation are outstanding.

## Extended modules
AndroidGestures and IOSGestures wrap driver-specific commands. DeviceActions exposes lifecycle, alert, keyboard, orientation and platform-dependent commands. MobileActions retries read-only transient errors, never blindly repeats a tap. DEVICES_JSON accepts independent device entries with UDIDs and optional ports. TAGS defaults to @web; use @native or @hybrid with APP and corresponding selector. The Android CI matrix runs on manual dispatch or weekly schedule. Unit tests cover retry and exception behavior. Native/hybrid, cloud and device commands require runtime validation. The .env.example is a reference; export variables in your shell before execution.

## Production hardening
The run dashboard is consolidated across local workers in reports/<run-id>/index.html with per-step status, duration, errors and embedded failure screenshots. summary.json is retained per run for historical analysis. The device matrix produces separate CI artifacts. Dedicated configs select Android, iOS, BrowserStack or LambdaTest. Locator fallback is deterministic and logged; no speculative locator substitution or automatic replay of mutating actions. Android reset is explicit and destructive. iOS simulator smoke is manual. Real app selectors, cloud credentials and actual device execution are required for acceptance. Screenshot artifacts may contain sensitive test data; use synthetic accounts and restrict artifact access.
