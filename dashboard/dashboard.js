const LOGIN_URL = "../auth/auth.html";

function guard() {
  const session = getSession();
  if (!session) {
    document.getElementById("app").hidden = true;
    sessionStorage.setItem(GUARD_FLAG, "1");
    location.replace(LOGIN_URL);
    return;
  }
  document.getElementById("userEmail").textContent = session.email;
  document.getElementById("loginAt").textContent = new Date(session.loginAt).toLocaleString("id-ID");
  document.getElementById("storageType").textContent =
    localStorage.getItem(SESSION_KEY) ? "localStorage" : "sessionStorage";
  document.getElementById("app").hidden = false;
  recordResult("TC-12", "Dashboard tampil");
}

document.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  recordResult("TC-10", getSession() ? "Session masih ada" : "Session terhapus");
  location.replace(LOGIN_URL);
});

// pageshow juga terpicu saat tombol Back, jadi dashboard tidak bisa dibuka lagi setelah logout.
window.addEventListener("pageshow", guard);
