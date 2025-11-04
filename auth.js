// auth.js - maneja registro, login, logout y control de roles (localStorage)
document.addEventListener("DOMContentLoaded", () => {
  // Asegurar usuario admin por defecto
  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (!users.some(u => u.username === "admin")) {
    users.push({ username: "admin", password: "12345", role: "admin" });
  }
  // 👉 Nuevo admin manual
if (!users.some(u => u.username === "superadmin")) {
  users.push({ username: "Claudia", password: "123", role: "admin" });
}

    localStorage.setItem("users", JSON.stringify(users));

  

  // Forms (if present)
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const logoutBtn = document.getElementById("logoutBtn");

  // LOGIN
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("loginUser").value.trim();
      const password = document.getElementById("loginPass").value.trim();
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const user = users.find(u => u.username === username);
      if (!user) {
        alert("Usuario no registrado");
        return;
      }
      if (user.password !== password) {
        alert("Usuario o contraseña incorrecto");
        return;
      }

      // Guardar sesión
      localStorage.setItem("currentUser", JSON.stringify({ username: user.username, role: user.role }));
      // Redirigir a home
      window.location.href = "home.html";
    });
  }

  // REGISTER
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const username = document.getElementById("regUser").value.trim();
      const password = document.getElementById("regPass").value.trim();

      let users = JSON.parse(localStorage.getItem("users")) || [];
      if (users.some(u => u.username === username)) {
        alert("El usuario ya existe");
        return;
      }
      users.push({ username, password, role: "comprador" });
      localStorage.setItem("users", JSON.stringify(users));
      alert("Registro exitoso. Ahora inicia sesión.");
      window.location.href = "index.html";
    });
  }

  // LOGOUT (if button exists)
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("currentUser");
      window.location.href = "index.html";
    });
  }

  // Show admin message + show/hide admin-only controls
  const current = JSON.parse(localStorage.getItem("currentUser"));
  if (current && current.role === "admin") {
    // add admin message badge if page has header
    const header = document.querySelector(".header");
    if (header) {
     const badge = document.createElement("img");
     
          badge.src = "imagenes/admin.png";
  badge.alt = "Administrador";
  badge.style.width = "50px";
  badge.style.height = "50px";
  badge.style.marginLeft = "12px";
  badge.style.verticalAlign = "middle";
      header.appendChild(badge);
     
      
    }
    // reveal elements with class admin-only
    document.querySelectorAll(".admin-only").forEach(el => el.style.display = "");
  } else {
    // hide admin-only
    document.querySelectorAll(".admin-only").forEach(el => el.style.display = "none");
  }

  // Protect pages (redirect to login if not logged in)
  const publicPages = ["index.html","register.html","contacto.html"];
  const path = window.location.pathname.split("/").pop();
  if (!current && !publicPages.includes(path) ) {
    window.location.href = "index.html";
  }

  // Insert logout button into nav if nav exists and no logout button in markup
  const nav = document.querySelector(".header nav");
  if (nav && !document.getElementById("logoutBtnInserted")) {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const btn = document.createElement("button");
    btn.id = "logoutBtnInserted";
    btn.textContent = currentUser ? "Cerrar sesión" : "Iniciar sesión";
    btn.className = currentUser ? "" : "";
    btn.style.marginLeft = "12px";
    btn.addEventListener("click", () => {
      if (currentUser) {
        localStorage.removeItem("currentUser");
        window.location.href = "index.html";
      } else {
        window.location.href = "index.html";
      }
    });
    nav.appendChild(btn);
  }
});




