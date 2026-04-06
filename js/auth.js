// Get users from storage
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// Save users
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// Signup
function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  const users = getUsers();

  // check existing
  const userExists = users.find(user => user.email === email);
  if (userExists) {
    alert("User already exists");
    return;
  }

  users.push({ email, password });
  saveUsers(users);

  alert("Signup successful!");
  window.location.href = "index.html";
}

// Login
function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const validUser = users.find(
    user => user.email === email && user.password === password
  );

  if (!validUser) {
    alert("Invalid credentials");
    return;
  }

  // Save session
  localStorage.setItem("currentUser", email);

  // Redirect
  window.location.href = "chat.html";
}

//logout function
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}