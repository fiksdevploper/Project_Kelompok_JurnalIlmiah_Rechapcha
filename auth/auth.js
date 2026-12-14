// SITE_KEY ada di ../config.js
// Akun dummy untuk prototype. Jangan pakai password asli.
const ADMIN = { email: "admin@prototype.test", password: "Admin123!" };

const $ = (id) => document.getElementById(id);
let captchaId = null;

window.onCaptchaLoad = () => {
  captchaId = grecaptcha.render("captcha", {
    sitekey: SITE_KEY,
    size: window.innerWidth < 380 ? "compact" : "normal",
  });
};

// Pengunjung dilempar dari dashboard karena belum login (TC-11).
if (sessionStorage.getItem(GUARD_FLAG)) {
  sessionStorage.removeItem(GUARD_FLAG);
  recordResult("TC-11", "Redirect login");
  $("message").textContent = "Silakan login dulu untuk membuka dashboard.";
}

function reject(text, testId) {
  $("message").textContent = text;
  if (testId) recordResult(testId, "Ditolak");
  if (captchaId !== null) grecaptcha.reset(captchaId);
}

$("loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = $("email").value.trim();
  const password = $("password").value;
  const token = captchaId === null ? "" : grecaptcha.getResponse(captchaId);
  const emailOk = email === ADMIN.email;
  const passOk = password === ADMIN.password;

  // TC-01 s/d TC-05 hanya dicatat jika captcha sudah dicentang,
  // supaya penolakan terbukti berasal dari input, bukan dari captcha.
  const inputCase = !email && !password ? "TC-01"
    : !email && passOk ? "TC-02"
    : emailOk && !password ? "TC-03"
    : email && !emailOk && passOk ? "TC-04"
    : emailOk && password && !passOk ? "TC-05"
    : null;

  if (!email || !password) return reject("Email dan password wajib diisi.", token && inputCase);
  if (!emailOk || !passOk) return reject("Email atau password salah.", token && inputCase);
  if (captchaId === null) return reject("reCAPTCHA belum termuat. Cek koneksi lalu muat ulang halaman.");
  if (!token) return reject("Centang reCAPTCHA dulu.", "TC-06");

  const remember = $("remember").checked;
  localStorage.removeItem(SESSION_KEY);
  sessionStorage.removeItem(SESSION_KEY);
  (remember ? localStorage : sessionStorage).setItem(
    SESSION_KEY, JSON.stringify({ email, loginAt: new Date().toISOString() })
  );

  // Baca ulang storage: hasil aktual diambil dari kondisi nyata.
  const where = localStorage.getItem(SESSION_KEY) ? "localStorage"
    : sessionStorage.getItem(SESSION_KEY) ? "sessionStorage" : "Tidak tersimpan";
  recordResult("TC-07", where === "Tidak tersimpan" ? "Gagal" : "Berhasil");
  recordResult(remember ? "TC-08" : "TC-09", where);
  location.href = "../dashboard/dashboard.html";
});
