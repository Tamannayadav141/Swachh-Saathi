function showLogin() {
  document.getElementById('login-form').classList.add('active');
  document.getElementById('signup-form').classList.remove('active');
}

function showSignup() {
  document.getElementById('signup-form').classList.add('active');
  document.getElementById('login-form').classList.remove('active');
}

// Signup Function
function signup() {
  const username = document.getElementById('signup-username').value.trim();
  const password = document.getElementById('signup-password').value.trim();

  if (!username || !password) {
    alert('Please fill out all fields!');
    return;
  }

  if (localStorage.getItem(username)) {
    alert('User already exists! Try logging in.');
    return;
  }

  // Save user data in localStorage
  localStorage.setItem(username, JSON.stringify({ password }));
  alert('Signup successful! You can now log in.');
  showLogin();
}

// Login Function
function login() {
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value.trim();

  const storedUser = localStorage.getItem(username);

  if (!storedUser) {
    alert('User not found! Please sign up first.');
    return;
  }

  const userData = JSON.parse(storedUser);

  if (userData.password === password) {
    localStorage.setItem('loggedInUser', username);
    alert('Login successful!');
    window.location.href = 'dashboard.html';
  } else {
    alert('Incorrect password!');
  }
}
