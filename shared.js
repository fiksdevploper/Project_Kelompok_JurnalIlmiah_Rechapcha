// Konstanta dan pencatat hasil uji, dipakai semua halaman.
const SESSION_KEY = "admin_session";
const LOG_KEY = "test_log";
const GUARD_FLAG = "guard_redirect";

const TEST_CASES = [
  { id: "TC-01", scenario: "Email dan password kosong", expected: "Ditolak" },
  { id: "TC-02", scenario: "Email kosong, password benar", expected: "Ditolak" },
  { id: "TC-03", scenario: "Password kosong, email benar", expected: "Ditolak" },
  { id: "TC-04", scenario: "Email salah, password benar", expected: "Ditolak" },
  { id: "TC-05", scenario: "Password salah, email benar", expected: "Ditolak" },
  { id: "TC-06", scenario: "Kredensial benar, reCAPTCHA belum dicentang", expected: "Ditolak" },
  { id: "TC-07", scenario: "Kredensial benar dan reCAPTCHA dicentang", expected: "Berhasil" },
  { id: "TC-08", scenario: "Login dengan Ingat saya dicentang", expected: "localStorage" },
  { id: "TC-09", scenario: "Login tanpa Ingat saya", expected: "sessionStorage" },
  { id: "TC-10", scenario: "Klik Keluar di dashboard", expected: "Session terhapus" },
  { id: "TC-11", scenario: "Buka dashboard tanpa login", expected: "Redirect login" },
  { id: "TC-12", scenario: "Buka dashboard setelah login", expected: "Dashboard tampil" },
];

function readLog() {
  try { return JSON.parse(localStorage.getItem(LOG_KEY)) || {}; }
  catch { return {}; }
}

// actual = perilaku yang benar-benar teramati; status dihitung dari perbandingan dengan expected.
function recordResult(id, actual) {
  const tc = TEST_CASES.find((t) => t.id === id);
  const log = readLog();
  log[id] = {
    actual,
    status: actual === tc.expected ? "Pass" : "Fail",
    time: new Date().toLocaleString("id-ID"),
  };
  localStorage.setItem(LOG_KEY, JSON.stringify(log));
}

function getSession() {
  const raw = localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
  try {
    const s = JSON.parse(raw);
    return s && s.email && s.loginAt ? s : null;
  } catch { return null; }
}
