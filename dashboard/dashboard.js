const LOGIN_URL = "../auth/auth.html";

// ===== Cek sesi: kalau belum login, lempar balik ke halaman login =====
const rawSession = localStorage.getItem("admin_session") || sessionStorage.getItem("admin_session");
let session = null;
try { session = JSON.parse(rawSession); } catch { session = null; }

if (!session || !session.token) {
    window.location.replace(LOGIN_URL);
}

// ===== Info pengguna & tanggal =====
const name = session?.user?.name || "Admin";
document.getElementById("userName").textContent = name;
document.getElementById("userAvatar").textContent = name.charAt(0).toUpperCase();
document.getElementById("todayDate").textContent = new Date().toLocaleDateString("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
});

// ===== Logout =====
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("admin_session");
    sessionStorage.removeItem("admin_session");
    window.location.replace(LOGIN_URL);
});

// ===== Sidebar mobile =====
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
function toggleSidebar(open) {
    sidebar.classList.toggle("is-open", open);
    overlay.classList.toggle("is-open", open);
}
document.getElementById("menuBtn").addEventListener("click", () => toggleSidebar(true));
overlay.addEventListener("click", () => toggleSidebar(false));

// ===== Data aktivitas (dummy — nanti ganti dengan fetch ke API) =====
const activities = [
    { name: "Rina Kusuma", action: "Mendaftar akun baru", time: "10 menit lalu", status: "ok" },
    { name: "Dimas Pratama", action: "Mengajukan perubahan data", time: "35 menit lalu", status: "wait" },
    { name: "Siti Nurhaliza", action: "Mengunggah laporan", time: "1 jam lalu", status: "ok" },
    { name: "Agus Setiawan", action: "Gagal login 3 kali", time: "2 jam lalu", status: "fail" },
    { name: "Putri Ayu", action: "Mengajukan akses admin", time: "Kemarin", status: "wait" },
];

const STATUS = {
    ok: { label: "Selesai", cls: "badge--ok" },
    wait: { label: "Menunggu", cls: "badge--wait" },
    fail: { label: "Ditolak", cls: "badge--fail" },
};

const tbody = document.getElementById("activityBody");
const emptyState = document.getElementById("emptyState");

function escapeHTML(str) {
    return str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderTable(rows) {
    tbody.innerHTML = rows.map((r) => `
    <tr>
      <td>${escapeHTML(r.name)}</td>
      <td>${escapeHTML(r.action)}</td>
      <td>${escapeHTML(r.time)}</td>
      <td><span class="badge ${STATUS[r.status].cls}">${STATUS[r.status].label}</span></td>
    </tr>`).join("");
    emptyState.hidden = rows.length > 0;
}

document.getElementById("searchInput").addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    renderTable(activities.filter((a) =>
        a.name.toLowerCase().includes(q) || a.action.toLowerCase().includes(q)
    ));
});

renderTable(activities);