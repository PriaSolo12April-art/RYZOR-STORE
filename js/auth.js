// RYZOR STORE — Authentication (Local Demo + Supabase Ready)
window.RyzorAuth = {
  getSession() {
    return localStorage.getItem("rizky_session") || "";
  },
  getUsers() {
    return JSON.parse(localStorage.getItem("rizky_users") || "[]");
  },
  loginOrRegister(mode, { name, email, password }) {
    const users = this.getUsers();
    if (mode === "Daftar") {
      if (users.some(u => u.email === email)) {
        return { ok: false, message: "Email sudah terdaftar di demo." };
      }
      users.push({ name, email, password, role: "customer" });
      localStorage.setItem("rizky_users", JSON.stringify(users));
      localStorage.setItem("rizky_session", email);
      return { ok: true, message: "Akun demo berhasil dibuat." };
    }
    const found = users.some(u => u.email === email && u.password === password);
    if (!found) {
      return { ok: false, message: "Akun tidak ditemukan. Daftar terlebih dahulu." };
    }
    localStorage.setItem("rizky_session", email);
    return { ok: true, message: "Berhasil masuk ke akun demo." };
  },
  logout() {
    localStorage.removeItem("rizky_session");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("loginBtn");
  const registerBtn = document.getElementById("registerBtn");
  const switchAccount = document.getElementById("switchAccount");
  const accountForm = document.getElementById("accountForm");
  if (!accountForm) return;

  const openAccountModal = mode => {
    const title = document.getElementById("accountTitle");
    const nameInput = document.getElementById("accountName");
    if (title) title.textContent = mode;
    if (nameInput) {
      nameInput.style.display = mode === "Daftar" ? "block" : "none";
      nameInput.parentElement.style.display = mode === "Daftar" ? "block" : "none";
    }
    accountForm.dataset.mode = mode;
    document.getElementById("accountModal")?.classList.add("show");
  };

  loginBtn?.addEventListener("click", () => openAccountModal("Masuk"));
  registerBtn?.addEventListener("click", () => openAccountModal("Daftar"));
  switchAccount?.addEventListener("click", () => {
    openAccountModal(accountForm.dataset.mode === "Masuk" ? "Daftar" : "Masuk");
  });

  accountForm.addEventListener("submit", e => {
    e.preventDefault();
    const res = window.RyzorAuth.loginOrRegister(e.target.dataset.mode || "Masuk", {
      name: document.getElementById("accountName")?.value || "",
      email: document.getElementById("accountEmail")?.value || "",
      password: document.getElementById("accountPassword")?.value || ""
    });
    window.RyzorNotify?.toast(res.message);
    if (res.ok) {
      document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.remove("show"));
    }
  });
});
