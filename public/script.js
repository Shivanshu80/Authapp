const apiBase = window.location.hostname === '127.0.0.1' && window.location.port === '5500'
  ? 'http://localhost:3000'
  : window.location.origin;
const resultEl = document.getElementById('result');
const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');
const webProfileBtn = document.getElementById('webProfileBtn');
const appProfileBtn = document.getElementById('appProfileBtn');

let accessToken = null;

function showResult(value, isError = false) {
  resultEl.textContent = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
  resultEl.style.color = isError ? '#f87171' : '#c7d2fe';
}

async function sendRequest(endpoint, options = {}) {
  const response = await fetch(`${apiBase}/auth/${endpoint}`, options);
  const payload = await response.json().catch(() => ({ message: 'Invalid JSON response' }));
  if (!response.ok) {
    throw new Error(payload.message || response.statusText || 'Request failed');
  }
  return payload;
}

registerForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const name = document.getElementById('registerName').value.trim();
  const email = document.getElementById('registerEmail').value.trim();
  const password = document.getElementById('registerPassword').value;
  const role = document.getElementById('registerRole').value;

  try {
    const user = await sendRequest('register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password, role }),
    });
    showResult('Registered successfully. You may now log in.');
  } catch (error) {
    showResult(error.message, true);
  }
});

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  try {
    const response = await sendRequest('login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    accessToken = response.access_token;
    showResult('Login successful. Token saved in memory.');
  } catch (error) {
    showResult(error.message, true);
  }
});

async function loadProfile(profileType) {
  if (!accessToken) {
    showResult('Please log in first.', true);
    return;
  }

  try {
    const profile = await sendRequest(profileType, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    showResult(profile);
  } catch (error) {
    showResult(error.message, true);
  }
}

webProfileBtn.addEventListener('click', () => loadProfile('webprofile'));
appProfileBtn.addEventListener('click', () => loadProfile('appprofile'));
