// ===== Prototype login (tanpa backend) =====
const DUMMY_USER = { email: "admin@gmail.ac.id", password: "admin123", name: "Admin" };
const DASHBOARD_URL = "../dashboard/dashboard.html";

const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const submitBtn = document.getElementById("submitBtn");
const alertBox = document.getElementById("formAlert");

// Tampilkan / sembunyikan kata sandi
togglePassword.addEventListener("click", () => {
    const show = passwordInput.type === "password";
    passwordInput.type = show ? "text" : "password";
    togglePassword.textContent = show ? "Tutup" : "Lihat";
    togglePassword.setAttribute("aria-label", show ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
});

function showAlert(message, type = "error") {
    alertBox.textContent = message;
    alertBox.className = `alert alert--${type}`;
    alertBox.hidden = false;
}

function clearAlert() {
    alertBox.hidden = true;
    [emailInput, passwordInput].forEach((el) => el.classList.remove("is-invalid"));
}

function validate(email, password) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        emailInput.classList.add("is-invalid");
        return "Format email belum benar.";
    }
    if (password.length < 6) {
        passwordInput.classList.add("is-invalid");
        return "Kata sandi minimal 6 karakter.";
    }
    return null;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearAlert();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // 1. Validasi input
    const error = validate(email, password);
    if (error) return showAlert(error);

    // 2. Cek reCAPTCHA sudah dicentang
    const captchaToken = typeof grecaptcha !== "undefined" ? grecaptcha.getResponse() : "";
    if (!captchaToken) return showAlert("Centang kotak reCAPTCHA dulu sebelum masuk.");

    // 3. Cocokkan dengan akun dummy
    if (email !== DUMMY_USER.email || password !== DUMMY_USER.password) {
        grecaptcha.reset(); // minta centang ulang setelah gagal
        passwordInput.classList.add("is-invalid");
        return showAlert("Email atau kata sandi salah.");
    }

    // 4. Simpan sesi & masuk dashboard
    submitBtn.disabled = true;
    submitBtn.textContent = "Memproses...";

    const storage = document.getElementById("remember").checked ? localStorage : sessionStorage;
    storage.setItem("admin_session", JSON.stringify({
        token: "prototype",
        user: { name: DUMMY_USER.name, email },
    }));

    showAlert("Berhasil masuk. Mengalihkan ke dashboard...", "success");
    setTimeout(() => (window.location.href = DASHBOARD_URL), 700);
});