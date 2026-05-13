import {
  estimateSecurityScore,
  getInitialDevices,
  summarizeDevices,
  toggleDevice,
  updateDeviceValue,
} from './devices.js';

const STORAGE_KEY = 'dre-home-device-dashboard-v1';
const state = {
  devices: loadDevices(),
  filter: 'all',
};

function loadDevices() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) && saved.length ? saved : getInitialDevices();
  } catch {
    return getInitialDevices();
  }
}

function saveDevices() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.devices));
}

function byFilter(device) {
  return state.filter === 'all' || device.status === state.filter || device.type.toLowerCase() === state.filter;
}

function render() {
  const summary = summarizeDevices(state.devices);
  const score = estimateSecurityScore(state.devices);
  document.querySelector('#online-count').textContent = summary.online;
  document.querySelector('#warning-count').textContent = summary.warning;
  document.querySelector('#offline-count').textContent = summary.offline;
  document.querySelector('#active-count').textContent = summary.active;
  document.querySelector('#security-score').textContent = `${score}%`;
  document.querySelector('#security-bar').style.width = `${score}%`;
  document.querySelector('#last-refresh').textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const grid = document.querySelector('#device-grid');
  const devices = state.devices.filter(byFilter);
  grid.innerHTML = devices.map(deviceCard).join('');

  document.querySelectorAll('[data-action="toggle"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.devices = toggleDevice(state.devices, button.dataset.id);
      saveDevices();
      render();
    });
  });

  document.querySelectorAll('[data-action="simulate"]').forEach((button) => {
    button.addEventListener('click', () => {
      state.devices = updateDeviceValue(state.devices, button.dataset.id, randomValue(button.dataset.type));
      saveDevices();
      render();
    });
  });
}

function deviceCard(device) {
  const statusText = device.status[0].toUpperCase() + device.status.slice(1);
  const powerText = device.power ? 'On' : 'Off';
  return `
    <article class="device-card ${device.status}">
      <div class="device-topline">
        <div class="device-icon" aria-hidden="true">${device.icon}</div>
        <span class="status-pill ${device.status}"><span></span>${statusText}</span>
      </div>
      <h3>${device.name}</h3>
      <p>${device.room} · ${device.type}</p>
      <div class="device-metric">
        <span>${device.metricLabel}</span>
        <strong>${device.value}</strong>
      </div>
      <div class="device-footer">
        <span>Updated ${device.updatedAt}</span>
        <span class="power-state">${powerText}</span>
      </div>
      <div class="device-actions">
        <button data-action="toggle" data-id="${device.id}" ${device.controllable ? '' : 'disabled'}>${device.power ? 'Turn off' : 'Turn on'}</button>
        <button data-action="simulate" data-id="${device.id}" data-type="${device.type}">Simulate update</button>
      </div>
    </article>`;
}

function randomValue(type) {
  const values = {
    Network: ['812 Mbps', '946 Mbps', '1.1 Gbps'],
    Security: ['Recording', 'Motion clear', 'Person detected'],
    Access: ['Closed', 'Open 2m', 'Open 18m'],
    Lighting: ['15%', '60%', 'On'],
    Climate: ['70°F', '72°F', '74°F'],
    Sensor: ['No signal', 'Battery 81%', 'Rain detected'],
  };
  const options = values[type] || ['Updated'];
  return options[Math.floor(Math.random() * options.length)];
}

document.querySelectorAll('[data-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    state.filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach((item) => item.classList.toggle('active', item === button));
    render();
  });
});

document.querySelector('#reset-demo').addEventListener('click', () => {
  state.devices = getInitialDevices();
  saveDevices();
  render();
});

render();
