function rows() {
  const log = readLog();
  return TEST_CASES.map((t) => {
    const r = log[t.id] || {};
    return [t.id, t.scenario, t.expected, r.actual || "-", r.status || "-", r.time || "-"];
  });
}

function render() {
  const data = rows();
  const body = document.getElementById("rows");
  body.replaceChildren(...data.map((row) => {
    const tr = document.createElement("tr");
    row.forEach((value, i) => {
      const td = document.createElement("td");
      td.textContent = value;
      if (i === 4) td.className = value;
      tr.appendChild(td);
    });
    return tr;
  }));
  const count = (s) => data.filter((r) => r[4] === s).length;
  document.getElementById("summary").textContent =
    `Pass: ${count("Pass")}, Fail: ${count("Fail")}, belum diuji: ${count("-")}`;
}

document.getElementById("export").addEventListener("click", () => {
  const header = ["ID", "Skenario", "Expected", "Actual", "Status", "Waktu uji"];
  const csv = [header, ...rows()]
    .map((r) => r.map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","))
    .join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv" }));
  link.download = "hasil-functional-testing.csv";
  link.click();
  URL.revokeObjectURL(link.href);
});

document.getElementById("reset").addEventListener("click", () => {
  [localStorage, sessionStorage].forEach((s) => {
    s.removeItem(SESSION_KEY);
    s.removeItem(LOG_KEY);
    s.removeItem(GUARD_FLAG);
  });
  render();
});

window.addEventListener("pageshow", render);
window.addEventListener("storage", render);
render();
