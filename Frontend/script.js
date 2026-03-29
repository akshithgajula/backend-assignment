const API = "https://backend-assignment.onrender.com/api";
// REGISTER
async function register() {
  await fetch(API + "/auth/register", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: ruser.value,
      password: rpass.value
    })
  });

  alert("Registered!");
}

// LOGIN
async function login() {
  const res = await fetch(API + "/auth/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: luser.value,
      password: lpass.value
    })
  });

  const data = await res.json();
  localStorage.setItem("token", data.token);

  window.location = "dashboard.html";
}