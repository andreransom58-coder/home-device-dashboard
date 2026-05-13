# Dre Home Command Center

A starter home-device dashboard for Dre's remote/home tinkering projects.

## Features

- Clean dark dashboard UI
- Device cards for router, camera, garage, lights, thermostat, and sensor
- Online/warning/offline summary counters
- Security score meter
- Demo controls for toggling devices and simulating updates
- Local browser persistence with `localStorage`
- Node test suite for dashboard logic

## Run in your VS Code/code-server IDE

Open a terminal in your IDE and run:

```bash
cd home-device-dashboard
npm test
npm start
```

Then open the forwarded/local URL for port `5173`.

If the repo is not in your IDE yet, upload/copy this folder there or clone it from GitHub after we create a project repo.

## Project structure

```text
src/index.html      Dashboard page
src/styles.css      Dark Linear-style UI
src/app.js          Browser interaction/rendering
src/devices.js      Testable device logic
tests/*.test.mjs    Node test suite
```

## Next upgrades

- Connect to Home Assistant API
- Add real camera/RTSP links
- Add MQTT device status
- Add login/authentication
- Add mobile-friendly PWA install
- Add backend API for remote control actions

## Safety note

This is currently a front-end demo. Do not wire real locks, doors, cameras, or power devices to public internet controls without authentication, HTTPS, and access logging.
