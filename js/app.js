const views = Array.from(document.querySelectorAll('.view'));
const navItems = Array.from(document.querySelectorAll('.nav-item'));
const viewMap = {
  dashboard: document.getElementById('dashboard'),
  portal: document.getElementById('portal'),
  'client-dashboard': document.getElementById('client-dashboard'),
  generator: document.getElementById('generator'),
  analytics: document.getElementById('analytics'),
  landing: document.getElementById('landing'),
  pricing: document.getElementById('pricing'),
  automation: document.getElementById('automation')
};
const jumpButtons = Array.from(document.querySelectorAll('[data-view-jump]'));
const toast = document.getElementById('demoToast');
const authTabButtons = Array.from(document.querySelectorAll('[data-auth-tab]'));
const authPanels = Array.from(document.querySelectorAll('[data-auth-panel]'));
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginIdentifierInput = document.getElementById('loginIdentifier');
const loginPasswordInput = document.getElementById('loginPassword');
const registerFullNameInput = document.getElementById('fullName');
const registerEmailInput = document.getElementById('registerEmail');
const registerCompanyInput = document.getElementById('companyName');
const registerUsernameInput = document.getElementById('registerUsername');
const registerPasswordInput = document.getElementById('registerPassword');
const registerConfirmPasswordInput = document.getElementById('registerConfirmPassword');
const forgotPasswordLink = document.getElementById('forgotPasswordLink');
const clientLogoutButton = document.getElementById('clientLogoutButton');
const clientDashboardAvatar = document.querySelector('#client-dashboard .client-avatar');
const clientDashboardName = document.getElementById('clientWelcomeName');
const clientDashboardCompany = document.getElementById('clientWelcomeCompany');
const clientDashboardId = document.getElementById('clientDashboardId');
const clientDashboardCompanyStat = document.getElementById('clientDashboardCompany');
const clientSubscriptionStatus = document.getElementById('clientSubscriptionStatus');
const clientPosterCount = document.getElementById('clientPosterCount');
const clientDashboardEmail = document.getElementById('clientDashboardEmail');
const clientDashboardUsername = document.getElementById('clientDashboardUsername');
const clientDashboardRole = document.getElementById('clientDashboardRole');
const clientWelcomeEmailStatus = document.getElementById('clientWelcomeEmailStatus');
const authModal = document.getElementById('registrationModal');
const authModalClose = document.getElementById('registrationModalClose');
const authModalClientId = document.getElementById('registrationClientId');
const authModalUsername = document.getElementById('registrationUsername');
const authModalEmail = document.getElementById('registrationEmail');
const authModalWelcomeCopy = document.getElementById('registrationWelcomeCopy');
const authModalEmailPreview = document.getElementById('registrationEmailPreview');
const authModalContinue = document.getElementById('registrationContinueButton');
const workflowSteps = Array.from(document.querySelectorAll('.workflow-step'));
const workflowLog = document.getElementById('workflowLog');
const workflowProgress = document.getElementById('workflowProgress');
const workflowState = document.getElementById('workflowState');
const workflowStepCount = document.getElementById('workflowStepCount');
const runGeneratorButton = document.getElementById('runGenerator');
const resetGeneratorButton = document.getElementById('resetGenerator');
const startWorkflowButton = document.getElementById('startWorkflow');
const calendarList = document.getElementById('calendarList');
const AUTH_USERS_KEY = 'utsavaiUsers';
const AUTH_SESSION_KEY = 'utsavaiCurrentUser';

const adminAccount = {
  clientId: 'Client000000',
  fullName: 'UtsavAI Admin',
  email: 'admin@utsavai.local',
  companyName: 'UtsavAI',
  username: 'admin',
  password: 'admin123',
  role: 'ADMIN',
  subscriptionStatus: 'Platform Owner',
  generatedPosters: 0
};

const festivalData = [
  { date: '18', month: 'JUN', title: 'Rath Yatra', brand: 'Om Foods', note: 'Performance launch' },
  { date: '25', month: 'JUN', title: 'Jagannath Special', brand: 'Nova Retail', note: 'Regional push' },
  { date: '03', month: 'JUL', title: 'Guru Purnima', brand: 'Zen Spa', note: 'Personal care' },
  { date: '12', month: 'JUL', title: 'Monsoon Fest', brand: 'Pulse Mart', note: 'Bundle offers' }
];

const workflowScript = [
  'Logo uploaded and normalized for brand ratio',
  'Festival selected with seasonal color palette',
  'Poster generated with AI composition and layout',
  'Brand kit applied across typography, logo, and CTA',
  'Caption generated for WhatsApp and social reuse',
  'Campaign queued and delivered to WhatsApp audience'
];

let workflowTimer = null;
let charts = [];
let currentAuthUser = null;

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function getStoredSession() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_SESSION_KEY) || 'null');
  } catch {
    return null;
  }
}

function saveSession(user) {
  localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
}

function clearSession() {
  localStorage.removeItem(AUTH_SESSION_KEY);
}

function getInitials(name) {
  return String(name || 'Client')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function setAuthTab(tabName) {
  authTabButtons.forEach((button) => {
    const isActive = button.dataset.authTab === tabName;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-selected', String(isActive));
  });
  authPanels.forEach((panel) => panel.classList.toggle('active', panel.dataset.authPanel === tabName));
}

function setFieldMessage(input, message) {
  const messageNode = document.querySelector(`[data-error-for="${input.name}"]`);
  if (messageNode) {
    messageNode.textContent = message;
  }
  input.classList.toggle('invalid', Boolean(message));
}

function setLoginMessage(key, message) {
  const messageNode = document.querySelector(`[data-login-message="${key}"]`);
  if (messageNode) {
    messageNode.textContent = message;
  }
}

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
}

function generateClientId(users) {
  const existingIds = new Set(users.map((user) => user.clientId));
  let clientId = '';
  do {
    clientId = `Client${Math.floor(100000 + Math.random() * 900000)}`;
  } while (existingIds.has(clientId));
  return clientId;
}

function showNotification(message, type = 'info') {
  toast.textContent = message;
  toast.className = `demo-toast show ${type}`;
  clearTimeout(showNotification.timer);
  showNotification.timer = setTimeout(() => {
    toast.className = 'demo-toast';
  }, 2600);
}

function showAuthModal(user, welcomeMessage, emailPreview) {
  authModalClientId.textContent = user.clientId;
  authModalUsername.textContent = user.username;
  authModalEmail.textContent = user.email;
  authModalWelcomeCopy.textContent = welcomeMessage;
  authModalEmailPreview.textContent = emailPreview;
  authModal.classList.add('show');
}

function hideAuthModal() {
  authModal.classList.remove('show');
}

function updateClientDashboard(user) {
  const displayName = user.fullName || 'Welcome User';
  const companyName = user.companyName || 'UtsavAI Client';
  const roleLabel = user.role === 'ADMIN' ? 'Admin' : 'Client';
  const subscriptionStatus = user.subscriptionStatus || 'Active Pro';
  const posterCount = Number(user.generatedPosters || 126);

  if (clientDashboardAvatar) clientDashboardAvatar.textContent = getInitials(displayName);
  if (clientDashboardName) clientDashboardName.textContent = displayName;
  if (clientDashboardCompany) clientDashboardCompany.textContent = companyName;
  if (clientDashboardId) clientDashboardId.textContent = user.clientId || 'Client000000';
  if (clientDashboardCompanyStat) clientDashboardCompanyStat.textContent = companyName;
  if (clientSubscriptionStatus) clientSubscriptionStatus.textContent = subscriptionStatus;
  if (clientPosterCount) clientPosterCount.textContent = posterCount.toLocaleString('en-IN');
  if (clientDashboardEmail) clientDashboardEmail.textContent = user.email || '';
  if (clientDashboardUsername) clientDashboardUsername.textContent = user.username || '';
  if (clientDashboardRole) clientDashboardRole.textContent = roleLabel;
  if (clientWelcomeEmailStatus) clientWelcomeEmailStatus.textContent = user.welcomeEmailSent ? 'Sent successfully' : 'Pending';
}

function showDashboardForUser(user) {
  currentAuthUser = user;
  updateClientDashboard(user);
  saveSession(user);
  if (user.role === 'ADMIN') {
    showNotification('Admin login successful', 'success');
    showView('dashboard');
    return;
  }
  showNotification(`Login successful. Welcome ${user.fullName || 'User'}`, 'success');
  showView('client-dashboard');
}

function validateRegisterForm() {
  const values = {
    fullName: registerFullNameInput.value.trim(),
    email: registerEmailInput.value.trim(),
    companyName: registerCompanyInput.value.trim(),
    username: registerUsernameInput.value.trim(),
    password: registerPasswordInput.value,
    confirmPassword: registerConfirmPasswordInput.value
  };

  const users = loadUsers();
  const usernameTaken = users.some((user) => user.username.toLowerCase() === values.username.toLowerCase()) || values.username.toLowerCase() === adminAccount.username;
  const errors = {
    fullName: values.fullName ? '' : 'Full name is required.',
    email: values.email ? (validateEmail(values.email) ? '' : 'Enter a valid email address.') : 'Email is required.',
    companyName: values.companyName ? '' : 'Company name is required.',
    username: values.username ? (usernameTaken ? 'Username already exists.' : '') : 'Username is required.',
    password: values.password ? (values.password.length >= 8 ? '' : 'Password must be at least 8 characters.') : 'Password is required.',
    confirmPassword: values.confirmPassword ? (values.password === values.confirmPassword ? '' : 'Passwords do not match.') : 'Retype password is required.'
  };

  Object.entries(errors).forEach(([key, message]) => {
    const field = document.getElementById(
      key === 'fullName' ? 'fullName' :
      key === 'email' ? 'registerEmail' :
      key === 'companyName' ? 'companyName' :
      key === 'username' ? 'registerUsername' :
      key === 'password' ? 'registerPassword' : 'registerConfirmPassword'
    );
    setFieldMessage(field, message);
  });

  return { valid: Object.values(errors).every((value) => !value), values };
}

function validateLoginForm() {
  const identifier = loginIdentifierInput.value.trim();
  const password = loginPasswordInput.value;
  setLoginMessage('identifier', identifier ? '' : 'Username or email is required.');
  setLoginMessage('password', password ? '' : 'Password is required.');
  return { valid: Boolean(identifier && password), identifier, password };
}

function buildWelcomeEmail(user) {
  return `Subject: Welcome to UtsavAI\n\nHello ${user.fullName},\n\nThank you for registering with UtsavAI.\n\nYour account has been successfully created.\n\nClient ID: ${user.clientId}\nUsername: ${user.username}\nPassword: ${user.password}\nCompany: ${user.companyName}\n\nYou can now login and start generating AI-powered festival posters.\n\nRegards,\nUtsavAI Team`;
}

function handleRegisterSubmit(event) {
  event.preventDefault();
  const result = validateRegisterForm();
  if (!result.valid) {
    showNotification('Please fix the highlighted registration fields.', 'error');
    return;
  }

  const users = loadUsers();
  const clientId = generateClientId(users);
  const newUser = {
    clientId,
    fullName: result.values.fullName,
    email: result.values.email,
    companyName: result.values.companyName,
    username: result.values.username,
    password: result.values.password,
    role: 'CLIENT',
    subscriptionStatus: 'Active Pro',
    generatedPosters: 126,
    welcomeEmailSent: true
  };

  users.push(newUser);
  saveUsers(users);

  const welcomeMessage = `Registration Successful\n\nClient ID: ${clientId}\nUsername: ${newUser.username}\nEmail: ${newUser.email}`;
  const emailPreview = buildWelcomeEmail(newUser);

  showAuthModal(newUser, welcomeMessage, emailPreview);
  showNotification(`Welcome email sent successfully to ${newUser.email}`, 'success');
  registerForm.reset();
  resetAuthMessages();
  setAuthTab('login');
  loginIdentifierInput.value = newUser.username;
  loginPasswordInput.value = newUser.password;
  loginIdentifierInput.focus();
}

function authenticateAdmin(identifier, password) {
  return identifier.toLowerCase() === adminAccount.username && password === adminAccount.password;
}

function authenticateClient(identifier, password) {
  const users = loadUsers();
  return users.find((user) => (user.username.toLowerCase() === identifier.toLowerCase() || user.email.toLowerCase() === identifier.toLowerCase()) && user.password === password) || null;
}

function handleLoginSubmit(event) {
  event.preventDefault();
  const result = validateLoginForm();
  if (!result.valid) {
    showNotification('Please enter your login details.', 'error');
    return;
  }

  const role = document.querySelector('input[name="loginRole"]:checked')?.value || 'client';
  const rememberMe = document.getElementById('rememberMe')?.checked;

  if (role === 'admin') {
    if (!authenticateAdmin(result.identifier, result.password)) {
      setLoginMessage('password', 'Invalid admin credentials.');
      showNotification('Admin login failed', 'error');
      return;
    }
    showDashboardForUser({ ...adminAccount, role: 'ADMIN', rememberMe });
    return;
  }

  const matchedUser = authenticateClient(result.identifier, result.password);
  if (!matchedUser) {
    setLoginMessage('password', 'Invalid username/email or password.');
    showNotification('Client login failed', 'error');
    return;
  }

  showDashboardForUser({ ...matchedUser, role: 'CLIENT', rememberMe });
}

function resetAuthMessages() {
  document.querySelectorAll('.field-message').forEach((element) => {
    element.textContent = '';
  });
  document.querySelectorAll('.auth-form input').forEach((input) => input.classList.remove('invalid'));
  setLoginMessage('identifier', '');
  setLoginMessage('password', '');
}

function bindAuthEvents() {
  authTabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      setAuthTab(button.dataset.authTab);
      resetAuthMessages();
    });
  });

  [registerFullNameInput, registerEmailInput, registerCompanyInput, registerUsernameInput, registerPasswordInput, registerConfirmPasswordInput].forEach((input) => {
    input.addEventListener('input', validateRegisterForm);
  });

  loginForm.addEventListener('submit', handleLoginSubmit);
  registerForm.addEventListener('submit', handleRegisterSubmit);

  [loginPasswordInput, registerPasswordInput, registerConfirmPasswordInput].forEach((input) => {
    const toggle = document.querySelector(`[data-toggle="${input.id}"]`);
    if (toggle) {
      toggle.addEventListener('click', () => {
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        toggle.innerHTML = isPassword ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
      });
    }
  });

  forgotPasswordLink.addEventListener('click', (event) => {
    event.preventDefault();
    showNotification('Password reset email placeholder ready for backend integration.', 'info');
  });

  authModalClose?.addEventListener('click', hideAuthModal);
  authModal?.addEventListener('click', (event) => {
    if (event.target?.dataset?.modalDismiss !== undefined) {
      hideAuthModal();
    }
  });
  authModalContinue?.addEventListener('click', () => {
    hideAuthModal();
    setAuthTab('login');
  });
  clientLogoutButton?.addEventListener('click', () => {
    clearSession();
    currentAuthUser = null;
    showNotification('Logged out successfully', 'success');
    showView('portal');
    setAuthTab('login');
  });
}

function restoreSession() {
  const sessionUser = getStoredSession();
  if (!sessionUser) return;
  currentAuthUser = sessionUser;
  updateClientDashboard(sessionUser);
  if (sessionUser.role === 'ADMIN') {
    showView('dashboard');
  } else {
    showView('client-dashboard');
  }
}

function showView(viewName) {
  views.forEach((view) => view.classList.remove('active'));
  const target = viewMap[viewName] || viewMap.dashboard;
  target.classList.add('active');
  navItems.forEach((item) => item.classList.toggle('active', item.getAttribute('href') === `#${viewName}`));
  window.history.replaceState(null, '', `#${viewName}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

navItems.forEach((item) => {
  item.addEventListener('click', (event) => {
    event.preventDefault();
    showView(item.getAttribute('href').replace('#', ''));
  });
});

jumpButtons.forEach((button) => {
  button.addEventListener('click', () => showView(button.dataset.viewJump));
});

function showToast(message) {
  showNotification(message, 'info');
}

function setWorkflowState(stepIndex) {
  workflowSteps.forEach((step, index) => step.classList.toggle('active', index === stepIndex));
  const completed = stepIndex + 1;
  workflowProgress.style.width = `${(completed / workflowSteps.length) * 100}%`;
  workflowState.textContent = workflowScript[stepIndex] || 'Ready to simulate a new campaign.';
  workflowStepCount.textContent = `${completed}/6 completed`;
  workflowLog.innerHTML = workflowScript.slice(0, completed).map((entry, index) => `
    <div class="log-item"><strong>Step ${index + 1}</strong><span>${entry}</span></div>
  `).join('');
}

function resetWorkflow() {
  if (workflowTimer) clearInterval(workflowTimer);
  workflowTimer = null;
  workflowSteps.forEach((step, index) => step.classList.toggle('active', index === 0));
  workflowProgress.style.width = '0%';
  workflowState.textContent = 'Ready to simulate a new campaign.';
  workflowStepCount.textContent = '0/6 completed';
  workflowLog.innerHTML = '<div class="log-item"><strong>Ready</strong><span>Press run to simulate the full AI workflow.</span></div>';
}

function runWorkflow() {
  resetWorkflow();
  let current = 0;
  workflowTimer = setInterval(() => {
    setWorkflowState(current);
    showToast(workflowScript[current]);
    current += 1;
    if (current >= workflowScript.length) {
      clearInterval(workflowTimer);
      workflowTimer = null;
      workflowState.textContent = 'Workflow completed and ready for delivery.';
      showToast('Campaign delivered to WhatsApp');
    }
  }, 900);
}

window.addEventListener('hashchange', () => {
  const nextView = window.location.hash.replace('#', '') || 'dashboard';
  showView(nextView);
});

runGeneratorButton.addEventListener('click', runWorkflow);
resetGeneratorButton.addEventListener('click', resetWorkflow);
startWorkflowButton.addEventListener('click', () => {
  showView('generator');
  runWorkflow();
});

function buildCalendar() {
  calendarList.innerHTML = festivalData.map((festival) => `
    <div class="calendar-item">
      <div class="calendar-date"><strong>${festival.date}</strong><span>${festival.month}</span></div>
      <div>
        <h4>${festival.title}</h4>
        <p>${festival.brand}</p>
        <small>${festival.note}</small>
      </div>
    </div>
  `).join('');
}

function destroyCharts() {
  charts.forEach((chart) => chart.destroy());
  charts = [];
}

function createCharts() {
  if (!window.Chart) return;
  destroyCharts();

  const baseGrid = {
    color: 'rgba(255,255,255,0.06)',
    drawBorder: false
  };

  charts.push(new Chart(document.getElementById('revenueChart'), {
    type: 'line',
    data: {
      labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb'],
      datasets: [
        {
          label: 'Revenue',
          data: [18, 22, 24, 29, 31, 35, 41, 48],
          borderColor: '#64d2ff',
          backgroundColor: 'rgba(100, 210, 255, 0.15)',
          tension: 0.45,
          fill: true,
          pointRadius: 3,
          pointBackgroundColor: '#64d2ff'
        },
        {
          label: 'Campaign spend',
          data: [9, 10, 11, 12, 13, 15, 16, 18],
          borderColor: '#8a7dff',
          backgroundColor: 'rgba(138, 125, 255, 0.1)',
          tension: 0.45,
          fill: true,
          pointRadius: 3,
          pointBackgroundColor: '#8a7dff'
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#eef3ff' } }
      },
      scales: {
        x: { ticks: { color: '#9fb0d0' }, grid: baseGrid },
        y: { ticks: { color: '#9fb0d0' }, grid: baseGrid }
      }
    }
  }));

  charts.push(new Chart(document.getElementById('planChart'), {
    type: 'doughnut',
    data: {
      labels: ['Starter', 'Growth', 'Enterprise'],
      datasets: [{ data: [34, 46, 20], backgroundColor: ['#64d2ff', '#8a7dff', '#35d07f'], borderWidth: 0 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { position: 'bottom', labels: { color: '#eef3ff', usePointStyle: true } } },
      cutout: '68%'
    }
  }));

  charts.push(new Chart(document.getElementById('posterChart'), {
    type: 'bar',
    data: {
      labels: ['Idea', 'Draft', 'Brand', 'Caption', 'Delivery'],
      datasets: [{ label: 'Seconds per step', data: [3, 5, 4, 2, 1], backgroundColor: ['#64d2ff', '#7bdfff', '#8a7dff', '#35d07f', '#ffd166'], borderRadius: 14 }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { ticks: { color: '#9fb0d0' }, grid: { display: false } },
        y: { ticks: { color: '#9fb0d0' }, grid: baseGrid }
      }
    }
  }));

  charts.push(new Chart(document.getElementById('deliveryChart'), {
    type: 'bar',
    data: {
      labels: ['WhatsApp', 'Email', 'Dashboard', 'API'],
      datasets: [{ label: 'Deliveries', data: [129, 53, 24, 9], backgroundColor: ['#35d07f', '#64d2ff', '#8a7dff', '#ffd166'], borderRadius: 18 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#9fb0d0' }, grid: { display: false } }, y: { ticks: { color: '#9fb0d0' }, grid: baseGrid } } }
  }));

  charts.push(new Chart(document.getElementById('engagementChart'), {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{ label: 'Engagement', data: [48, 54, 60, 64, 71, 77, 83], borderColor: '#35d07f', backgroundColor: 'rgba(53,208,127,0.12)', tension: 0.4, fill: true, pointRadius: 2 }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#eef3ff' } } }, scales: { x: { ticks: { color: '#9fb0d0' }, grid: baseGrid }, y: { ticks: { color: '#9fb0d0' }, grid: baseGrid } } }
  }));

  charts.push(new Chart(document.getElementById('seasonalityChart'), {
    type: 'radar',
    data: {
      labels: ['Brand recall', 'Open rate', 'CTR', 'Delivery', 'Repeat usage', 'Upsell'],
      datasets: [{ label: 'Q2 strength', data: [84, 78, 69, 91, 87, 73], borderColor: '#64d2ff', backgroundColor: 'rgba(100,210,255,0.12)', pointBackgroundColor: '#64d2ff' }]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#eef3ff' } } }, scales: { r: { angleLines: { color: 'rgba(255,255,255,0.08)' }, grid: { color: 'rgba(255,255,255,0.08)' }, pointLabels: { color: '#eef3ff' }, ticks: { color: '#9fb0d0', backdropColor: 'transparent' } } } }
  }));

  charts.push(new Chart(document.getElementById('automationChart'), {
    type: 'line',
    data: {
      labels: ['1h', '2h', '3h', '4h', '5h', '6h'],
      datasets: [
        { label: 'Auto-generated', data: [22, 27, 30, 35, 42, 49], borderColor: '#8a7dff', backgroundColor: 'rgba(138,125,255,0.14)', tension: 0.35, fill: true },
        { label: 'Human review', data: [8, 9, 10, 11, 12, 13], borderColor: '#ffb84d', backgroundColor: 'rgba(255,184,77,0.12)', tension: 0.35, fill: true }
      ]
    },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#eef3ff' } } }, scales: { x: { ticks: { color: '#9fb0d0' }, grid: baseGrid }, y: { ticks: { color: '#9fb0d0' }, grid: baseGrid } } }
  }));
}

buildCalendar();
bindAuthEvents();
validateRegisterForm();
resetWorkflow();
createCharts();
if (getStoredSession()) {
  restoreSession();
} else {
  showView(window.location.hash.replace('#', '') || 'dashboard');
  setAuthTab('login');
}
window.addEventListener('resize', () => charts.forEach((chart) => chart.resize()));
