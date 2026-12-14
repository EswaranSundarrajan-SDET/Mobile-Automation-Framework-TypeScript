#!/usr/bin/env bash
set -euo pipefail
args=(--address 127.0.0.1)
if [[ "${PLATFORM:-android}" == android ]]; then
  args+=(--allow-insecure=uiautomator2:chromedriver_autodownload)
fi
appium "${args[@]}" > appium.log 2>&1 &
pid=$!
trap 'rc=$?; if [[ $rc != 0 ]]; then tail -120 appium.log; fi; kill "$pid" 2>/dev/null || true' EXIT
for i in {1..90}; do
  if curl -fs http://127.0.0.1:4723/status >/dev/null; then break; fi
  kill -0 "$pid"
  sleep 2
done
curl -fsS http://127.0.0.1:4723/status
npm test
