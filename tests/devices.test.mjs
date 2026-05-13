import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getInitialDevices,
  summarizeDevices,
  toggleDevice,
  updateDeviceValue,
  estimateSecurityScore,
} from '../src/devices.js';

test('initial devices include online, warning, and offline states', () => {
  const devices = getInitialDevices();
  assert.ok(devices.length >= 6);
  const statuses = new Set(devices.map((device) => device.status));
  assert.ok(statuses.has('online'));
  assert.ok(statuses.has('warning'));
  assert.ok(statuses.has('offline'));
});

test('summarizeDevices counts totals by status and active devices', () => {
  const summary = summarizeDevices([
    { status: 'online', power: true },
    { status: 'online', power: false },
    { status: 'warning', power: true },
    { status: 'offline', power: false },
  ]);
  assert.deepEqual(summary, {
    total: 4,
    online: 2,
    warning: 1,
    offline: 1,
    active: 2,
  });
});

test('toggleDevice flips only the selected controllable device', () => {
  const devices = [
    { id: 'router', power: true, controllable: false },
    { id: 'lamp', power: false, controllable: true },
  ];
  const updated = toggleDevice(devices, 'lamp');
  assert.equal(updated.find((device) => device.id === 'lamp').power, true);
  assert.equal(updated.find((device) => device.id === 'router').power, true);
  assert.notEqual(updated, devices);
});

test('toggleDevice leaves non-controllable devices unchanged', () => {
  const devices = [{ id: 'router', power: true, controllable: false }];
  const updated = toggleDevice(devices, 'router');
  assert.equal(updated[0].power, true);
});

test('updateDeviceValue updates metric and timestamp without mutating original', () => {
  const devices = [{ id: 'sensor', value: '72°F', updatedAt: 'old' }];
  const updated = updateDeviceValue(devices, 'sensor', '73°F', 'now');
  assert.equal(updated[0].value, '73°F');
  assert.equal(updated[0].updatedAt, 'now');
  assert.equal(devices[0].value, '72°F');
});

test('estimateSecurityScore rewards online devices and penalizes offline/warnings', () => {
  const score = estimateSecurityScore([
    { status: 'online' },
    { status: 'online' },
    { status: 'warning' },
    { status: 'offline' },
  ]);
  assert.equal(score, 65);
});
