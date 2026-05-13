export function getInitialDevices() {
  return [
    {
      id: 'router',
      name: 'Home Router',
      room: 'Network Closet',
      type: 'Network',
      icon: '📡',
      status: 'online',
      power: true,
      controllable: false,
      value: '946 Mbps',
      metricLabel: 'WAN speed',
      updatedAt: 'just now',
    },
    {
      id: 'front-camera',
      name: 'Front Door Camera',
      room: 'Porch',
      type: 'Security',
      icon: '🎥',
      status: 'online',
      power: true,
      controllable: true,
      value: 'Recording',
      metricLabel: 'Mode',
      updatedAt: '1 min ago',
    },
    {
      id: 'garage-door',
      name: 'Garage Door',
      room: 'Garage',
      type: 'Access',
      icon: '🚪',
      status: 'warning',
      power: true,
      controllable: true,
      value: 'Open 18m',
      metricLabel: 'State',
      updatedAt: '18 min ago',
    },
    {
      id: 'living-room-lights',
      name: 'Living Room Lights',
      room: 'Living Room',
      type: 'Lighting',
      icon: '💡',
      status: 'online',
      power: false,
      controllable: true,
      value: 'Off',
      metricLabel: 'Brightness',
      updatedAt: '5 min ago',
    },
    {
      id: 'thermostat',
      name: 'Thermostat',
      room: 'Hallway',
      type: 'Climate',
      icon: '🌡️',
      status: 'online',
      power: true,
      controllable: true,
      value: '72°F',
      metricLabel: 'Temp',
      updatedAt: '2 min ago',
    },
    {
      id: 'backyard-sensor',
      name: 'Backyard Sensor',
      room: 'Backyard',
      type: 'Sensor',
      icon: '🌧️',
      status: 'offline',
      power: false,
      controllable: false,
      value: 'No signal',
      metricLabel: 'Battery',
      updatedAt: '2 hrs ago',
    },
  ];
}

export function summarizeDevices(devices) {
  return devices.reduce(
    (summary, device) => {
      summary.total += 1;
      if (device.status in summary) summary[device.status] += 1;
      if (device.power) summary.active += 1;
      return summary;
    },
    { total: 0, online: 0, warning: 0, offline: 0, active: 0 },
  );
}

export function toggleDevice(devices, id) {
  return devices.map((device) => {
    if (device.id !== id || !device.controllable) return { ...device };
    const nextPower = !device.power;
    return {
      ...device,
      power: nextPower,
      value: device.type === 'Lighting' ? (nextPower ? 'On' : 'Off') : device.value,
      updatedAt: 'just now',
    };
  });
}

export function updateDeviceValue(devices, id, value, updatedAt = 'just now') {
  return devices.map((device) =>
    device.id === id ? { ...device, value, updatedAt } : { ...device },
  );
}

export function estimateSecurityScore(devices) {
  if (!devices.length) return 0;
  const statusPoints = devices.reduce((score, device) => {
    if (device.status === 'online') return score + 100;
    if (device.status === 'warning') return score + 50;
    return score + 10;
  }, 0);
  return Math.round(statusPoints / devices.length);
}
