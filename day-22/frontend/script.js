
const registerForm = document.getElementById('register-form');
  const loginForm = document.getElementById('login-form');
  const toggleText = document.querySelector('.toggle');
  const formTitle = document.getElementById('form-title');

  function toggleForm() {
    if (registerForm.style.display === 'none') {
      registerForm.style.display = 'block';
      loginForm.style.display = 'none';
      //toggleText.innerText = 'Already have an account? Login';
      formTitle.innerText = 'Register';
    } else {
      registerForm.style.display = 'none';
      loginForm.style.display = 'block';
      toggleText.innerText = 'Don\'t have an account? Register';
      formTitle.innerText = 'Login';
    }
 }




async function loginUser() {
  const res = await fetch('http://localhost:3000/api/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  localStorage.setItem('token', data.token);
  localStorage.setItem('role', data.user.role);

  if (data.user.role === 'admin') window.location.href = 'admin.html';
  else window.location.href = 'profile.html';
}

async function getProfile() {
  const token = localStorage.getItem('token');
  const res = await fetch('http://localhost:3000/api/profile', {
    headers: { Authorization: `Bearer ${token}` },
  });
  const user = await res.json();
  // show profile info
}

async function getAllUsers() {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  if (role !== 'admin') return alert('Access denied');

  const res = await fetch('http://localhost:3000/api/admin/users', {
    headers: { Authorization: `Bearer ${token}` },
  });
  const users = await res.json();
  // show user table
}
