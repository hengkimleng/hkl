/*
 * app.js — client-side demo logic for the QlinicOS Dental app shell.
 * All data is stored in localStorage (no backend). This is a front-end
 * demo of the clinic workflow, not a production medical records system.
 */

const DB_KEY = "qlinicos_dental_db";

function loadDB() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn("Could not read local data, starting fresh.", e);
  }
  return { patients: [], appointments: [], dentalCharts: {}, invoices: [] };
}

function saveDB() {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

let db = loadDB();

function uid(prefix) {
  return prefix + "_" + Math.random().toString(36).slice(2, 9);
}

function money(n) {
  return "$" + Number(n || 0).toFixed(2);
}

function patientName(id) {
  const p = db.patients.find((p) => p.id === id);
  return p ? p.name : "—";
}

/* ============================================================
   VIEW ROUTING
============================================================ */
const viewTitleKeys = {
  dashboard: "dash.title",
  registration: "reg.title",
  appointments: "appt.title",
  dentalchart: "chart.title",
  copilot: "copilot.title",
  billing: "bill.title",
};

function showView(name) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById("view-" + name)?.classList.add("active");

  document.querySelectorAll(".side-link[data-view]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-view") === name);
  });

  const titleEl = document.querySelector("[data-view-title]");
  if (titleEl) {
    titleEl.setAttribute("data-i18n", viewTitleKeys[name] || "");
    titleEl.textContent = t(viewTitleKeys[name] || "");
  }
  localStorage.setItem("qlinicos_last_view", name);
}

document.querySelectorAll(".side-link[data-view]").forEach((btn) => {
  btn.addEventListener("click", () => showView(btn.getAttribute("data-view")));
});

/* ============================================================
   PATIENT SELECT DROPDOWNS (shared refresh)
============================================================ */
function refreshPatientSelects() {
  const selects = [
    document.getElementById("aPatient"),
    document.getElementById("chartPatient"),
    document.getElementById("bPatient"),
  ];
  selects.forEach((sel) => {
    if (!sel) return;
    const current = sel.value;
    const placeholder = sel.querySelector("option[value='']");
    sel.innerHTML = "";
    if (placeholder) sel.appendChild(placeholder);
    else {
      const opt = document.createElement("option");
      opt.value = "";
      opt.setAttribute("data-i18n", "appt.selectPatient");
      opt.textContent = t("appt.selectPatient");
      sel.appendChild(opt);
    }
    db.patients.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = p.name;
      sel.appendChild(opt);
    });
    if (db.patients.some((p) => p.id === current)) sel.value = current;
  });
  applyTranslations(document);
}

/* ============================================================
   REGISTRATION
============================================================ */
function renderPatients() {
  const tbody = document.getElementById("patientTable");
  if (!tbody) return;
  tbody.innerHTML = "";
  if (db.patients.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="5" data-i18n="reg.empty">${t("reg.empty")}</td></tr>`;
    return;
  }
  db.patients.forEach((p) => {
    const genderKey = "reg.gender." + p.gender;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${escapeHtml(p.name)}</td>
      <td>${escapeHtml(p.phone || "—")}</td>
      <td>${escapeHtml(p.dob || "—")}</td>
      <td>${t(genderKey)}</td>
      <td><button class="btn btn-danger btn-sm" data-delete-patient="${p.id}" data-i18n="reg.delete">${t("reg.delete")}</button></td>
    `;
    tbody.appendChild(tr);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str ?? "";
  return div.innerHTML;
}

document.getElementById("patientForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const patient = {
    id: uid("pt"),
    name: document.getElementById("pName").value.trim(),
    phone: document.getElementById("pPhone").value.trim(),
    dob: document.getElementById("pDob").value,
    gender: document.getElementById("pGender").value,
    address: document.getElementById("pAddress").value.trim(),
  };
  if (!patient.name) return;
  db.patients.push(patient);
  saveDB();
  e.target.reset();
  renderPatients();
  refreshPatientSelects();
});

document.getElementById("patientTable")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-delete-patient]");
  if (!btn) return;
  if (!confirm(t("common.confirmDelete"))) return;
  const id = btn.getAttribute("data-delete-patient");
  db.patients = db.patients.filter((p) => p.id !== id);
  db.appointments = db.appointments.filter((a) => a.patientId !== id);
  db.invoices = db.invoices.filter((inv) => inv.patientId !== id);
  delete db.dentalCharts[id];
  saveDB();
  renderPatients();
  refreshPatientSelects();
  renderAppointments();
  renderInvoices();
});

/* ============================================================
   APPOINTMENTS
============================================================ */
function renderAppointments() {
  const tbody = document.getElementById("apptTable");
  const dashTbody = document.getElementById("dashApptTable");
  const sorted = [...db.appointments].sort((a, b) =>
    (a.date + a.time).localeCompare(b.date + b.time)
  );

  if (tbody) {
    tbody.innerHTML = "";
    if (sorted.length === 0) {
      tbody.innerHTML = `<tr class="empty-row"><td colspan="7">${t("appt.empty")}</td></tr>`;
    } else {
      sorted.forEach((a) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${escapeHtml(patientName(a.patientId))}</td>
          <td>${escapeHtml(a.date)}</td>
          <td>${escapeHtml(a.time)}</td>
          <td>${escapeHtml(a.dentist || "—")}</td>
          <td>${escapeHtml(a.reason || "—")}</td>
          <td><span class="pill ${a.status}">${t("appt.status." + a.status)}</span></td>
          <td style="display:flex;gap:6px;">
            ${a.status === "scheduled" ? `<button class="btn btn-ghost btn-sm" data-done="${a.id}">${t("appt.markDone")}</button>` : ""}
            <button class="btn btn-danger btn-sm" data-cancel="${a.id}">${t("appt.delete")}</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }
  }

  // Dashboard widgets
  const today = new Date().toISOString().slice(0, 10);
  const todays = sorted.filter((a) => a.date === today);
  if (dashTbody) {
    dashTbody.innerHTML = "";
    if (todays.length === 0) {
      dashTbody.innerHTML = `<tr class="empty-row"><td colspan="6">${t("dash.noAppts")}</td></tr>`;
    } else {
      todays.forEach((a) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${escapeHtml(patientName(a.patientId))}</td>
          <td>${escapeHtml(a.date)}</td>
          <td>${escapeHtml(a.time)}</td>
          <td>${escapeHtml(a.dentist || "—")}</td>
          <td>${escapeHtml(a.reason || "—")}</td>
          <td><span class="pill ${a.status}">${t("appt.status." + a.status)}</span></td>
        `;
        dashTbody.appendChild(tr);
      });
    }
  }

  const statAppts = document.getElementById("statAppts");
  const statWaiting = document.getElementById("statWaiting");
  if (statAppts) statAppts.textContent = todays.length;
  if (statWaiting) statWaiting.textContent = todays.filter((a) => a.status === "scheduled").length;
}

document.getElementById("apptForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const patientId = document.getElementById("aPatient").value;
  if (!patientId) {
    alert(t("appt.needPatient"));
    return;
  }
  db.appointments.push({
    id: uid("ap"),
    patientId,
    date: document.getElementById("aDate").value,
    time: document.getElementById("aTime").value,
    dentist: document.getElementById("aDentist").value.trim(),
    reason: document.getElementById("aReason").value.trim(),
    status: "scheduled",
  });
  saveDB();
  e.target.reset();
  renderAppointments();
});

document.getElementById("apptTable")?.addEventListener("click", (e) => {
  const doneBtn = e.target.closest("[data-done]");
  const cancelBtn = e.target.closest("[data-cancel]");
  if (doneBtn) {
    const a = db.appointments.find((a) => a.id === doneBtn.getAttribute("data-done"));
    if (a) a.status = "done";
    saveDB();
    renderAppointments();
  } else if (cancelBtn) {
    if (!confirm(t("common.confirmDelete"))) return;
    db.appointments = db.appointments.filter((a) => a.id !== cancelBtn.getAttribute("data-cancel"));
    saveDB();
    renderAppointments();
  }
});

/* ============================================================
   DENTAL CHART  (FDI / two-digit tooth numbering)
============================================================ */
const UPPER_ROW = [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28];
const LOWER_ROW = [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38];

const TOOTH_STATUSES = ["healthy", "caries", "filled", "crown", "missing", "rootcanal"];

function renderDentalChart() {
  const patientId = document.getElementById("chartPatient")?.value;
  const area = document.getElementById("chartArea");
  if (!area) return;

  if (!patientId) {
    area.innerHTML = `<p style="color:var(--muted);font-size:14px;">${t("chart.needPatient")}</p>`;
    return;
  }

  const chart = db.dentalCharts[patientId] || {};

  const legend = [
    ["healthy", "chart.status.healthy", "#ffffff"],
    ["caries", "chart.status.caries", "#fecaca"],
    ["filled", "chart.status.filled", "#bfdbfe"],
    ["crown", "chart.status.crown", "#fde68a"],
    ["missing", "chart.status.missing", "#e2e8f0"],
    ["rootcanal", "chart.status.rootcanal", "#ddd6fe"],
  ];

  const legendHtml = `
    <div class="chart-legend">
      ${legend.map(([key, i18n, color]) => `
        <span class="legend-item">
          <span class="legend-swatch" style="background:${color}"></span>
          ${t(i18n)}
        </span>
      `).join("")}
    </div>
  `;

  function toothHtml(n) {
    const status = chart[n] || "healthy";
    return `<div class="tooth" data-tooth="${n}" data-status="${status}" title="${n}">${n}</div>`;
  }

  area.innerHTML = `
    <p style="color:var(--muted);font-size:14px;margin-bottom:14px;">${t("chart.instruction")}</p>
    ${legendHtml}
    <div class="tooth-label">${t("chart.upper")}</div>
    <div class="teeth-row">${UPPER_ROW.map(toothHtml).join("")}</div>
    <div class="tooth-label">${t("chart.lower")}</div>
    <div class="teeth-row">${LOWER_ROW.map(toothHtml).join("")}</div>
    <button class="btn btn-primary" id="saveChartBtn" style="margin-top:10px;">${t("chart.save")}</button>
  `;

  area.querySelectorAll(".tooth").forEach((el) => {
    el.addEventListener("click", () => {
      const n = el.getAttribute("data-tooth");
      const current = chart[n] || "healthy";
      const next = TOOTH_STATUSES[(TOOTH_STATUSES.indexOf(current) + 1) % TOOTH_STATUSES.length];
      chart[n] = next;
      el.setAttribute("data-status", next);
    });
  });

  document.getElementById("saveChartBtn")?.addEventListener("click", () => {
    db.dentalCharts[patientId] = chart;
    saveDB();
    alert(t("chart.saved"));
  });
}

document.getElementById("chartPatient")?.addEventListener("change", renderDentalChart);

/* ============================================================
   AI COPILOT (rule-based demo — not a real AI model)
============================================================ */
function fillTemplate(key, vars) {
  let str = t(key);
  Object.entries(vars || {}).forEach(([k, v]) => {
    str = str.replace(`{${k}}`, v);
  });
  return str;
}

function generateSOAP(text) {
  const lower = text.toLowerCase();

  const toothMatch = text.match(/(?:tooth|ធ្មេញលេខ|ធ្មេញ)\s*#?\s*(\d{1,2})/i);
  const toothNum = toothMatch ? toothMatch[1] : null;

  const hasPain = /(pain|ache|sensitiv|ឈឺ|រសើប)/i.test(lower);
  const hasCaries = /(cavity|caries|decay|រុំពុក|ខូច)/i.test(lower);
  const hasFilling = /(filling|filled|restoration|សំណង|បំពេញ)/i.test(lower);
  const hasExtraction = /(extract|pulled|removed|ដកធ្មេញ|ដក)/i.test(lower);
  const hasCleaning = /(clean|scaling|polish|សម្អាត|ខាត់)/i.test(lower);
  const drugMatch = text.match(/(ibuprofen|amoxicillin|paracetamol|acetaminophen|metronidazole|vejapong|ថ្នាំ\s*[ក-៿\w]+)/i);

  const objectiveLines = [];
  if (toothNum) objectiveLines.push(fillTemplate("copilot.tmpl.toothFound", { n: toothNum }));
  if (hasCaries) objectiveLines.push(t("copilot.tmpl.caries"));
  if (hasFilling) objectiveLines.push(t("copilot.tmpl.filling"));
  if (hasExtraction) objectiveLines.push(t("copilot.tmpl.extraction"));
  if (hasCleaning) objectiveLines.push(t("copilot.tmpl.cleaning"));
  if (hasPain) objectiveLines.push(t("copilot.tmpl.painPresent"));
  if (objectiveLines.length === 0) objectiveLines.push(t("copilot.tmpl.noFindings"));

  let assessment;
  if (hasExtraction) assessment = t("copilot.tmpl.assessExtraction");
  else if (hasCaries || hasFilling) assessment = t("copilot.tmpl.assessCaries");
  else assessment = t("copilot.tmpl.assessRoutine");

  const planLines = [];
  if (hasFilling || hasCaries) planLines.push(t("copilot.tmpl.planFilling"));
  if (hasExtraction) planLines.push(t("copilot.tmpl.planExtraction"));
  if (hasCleaning) planLines.push(t("copilot.tmpl.planCleaning"));
  if (drugMatch) planLines.push(fillTemplate("copilot.tmpl.planMedication", { drug: drugMatch[1] }));
  if (planLines.length === 0) planLines.push(t("copilot.tmpl.planGeneric"));

  return {
    subjective: fillTemplate("copilot.tmpl.subjective", { text: text.trim() }),
    objective: objectiveLines.join(" "),
    assessment,
    plan: planLines.join(" "),
  };
}

document.getElementById("copilotGenerate")?.addEventListener("click", () => {
  const input = document.getElementById("copilotInput").value.trim();
  const out = document.getElementById("copilotOutput");
  if (!input) {
    out.innerHTML = `<p style="color:var(--muted);font-size:14px;">${t("copilot.empty")}</p>`;
    return;
  }
  const soap = generateSOAP(input);
  out.innerHTML = `
    <div class="soap-block"><h4>${t("copilot.s")}</h4><p>${escapeHtml(soap.subjective)}</p></div>
    <div class="soap-block"><h4>${t("copilot.o")}</h4><p>${escapeHtml(soap.objective)}</p></div>
    <div class="soap-block"><h4>${t("copilot.a")}</h4><p>${escapeHtml(soap.assessment)}</p></div>
    <div class="soap-block"><h4>${t("copilot.p")}</h4><p>${escapeHtml(soap.plan)}</p></div>
  `;
});

/* ============================================================
   BILLING
============================================================ */
let currentInvoiceItems = [];

function renderInvoiceItems() {
  const ul = document.getElementById("invoiceItems");
  const totalEl = document.getElementById("invoiceTotal");
  if (!ul) return;
  ul.innerHTML = "";
  if (currentInvoiceItems.length === 0) {
    ul.innerHTML = `<li style="color:var(--muted);">${t("bill.noItems")}</li>`;
  } else {
    currentInvoiceItems.forEach((item, idx) => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${escapeHtml(item.name)}</span><span>${money(item.price)} <button class="btn btn-sm btn-danger" style="margin-left:8px;" data-remove-item="${idx}">${t("bill.remove")}</button></span>`;
      ul.appendChild(li);
    });
  }
  const total = currentInvoiceItems.reduce((sum, i) => sum + Number(i.price || 0), 0);
  if (totalEl) totalEl.textContent = money(total);
}

document.getElementById("bAddItem")?.addEventListener("click", () => {
  const name = document.getElementById("bItem").value.trim();
  const price = parseFloat(document.getElementById("bPrice").value);
  if (!name || isNaN(price)) return;
  currentInvoiceItems.push({ name, price });
  document.getElementById("bItem").value = "";
  document.getElementById("bPrice").value = "";
  renderInvoiceItems();
});

document.getElementById("invoiceItems")?.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-remove-item]");
  if (!btn) return;
  currentInvoiceItems.splice(Number(btn.getAttribute("data-remove-item")), 1);
  renderInvoiceItems();
});

function renderInvoices() {
  const tbody = document.getElementById("invoiceTable");
  if (!tbody) return;
  tbody.innerHTML = "";
  if (db.invoices.length === 0) {
    tbody.innerHTML = `<tr class="empty-row"><td colspan="6">${t("bill.empty")}</td></tr>`;
    return;
  }
  [...db.invoices].reverse().forEach((inv) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${inv.number}</td>
      <td>${escapeHtml(patientName(inv.patientId))}</td>
      <td>${escapeHtml(inv.date)}</td>
      <td>${money(inv.total)}</td>
      <td><span class="pill ${inv.status}">${t("bill.status." + inv.status)}</span></td>
      <td style="display:flex;gap:6px;">
        ${inv.status === "unpaid" ? `<button class="btn btn-ghost btn-sm" data-paid="${inv.id}">${t("bill.markPaid")}</button>` : ""}
        <button class="btn btn-ghost btn-sm" data-print="${inv.id}">${t("bill.print")}</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("bGenerate")?.addEventListener("click", () => {
  const patientId = document.getElementById("bPatient").value;
  if (!patientId) {
    alert(t("bill.needPatient"));
    return;
  }
  if (currentInvoiceItems.length === 0) {
    alert(t("bill.needItems"));
    return;
  }
  const total = currentInvoiceItems.reduce((sum, i) => sum + Number(i.price || 0), 0);
  const invoice = {
    id: uid("inv"),
    number: "INV-" + String(db.invoices.length + 1).padStart(4, "0"),
    patientId,
    date: new Date().toISOString().slice(0, 10),
    items: currentInvoiceItems,
    total,
    status: "unpaid",
  };
  db.invoices.push(invoice);
  saveDB();
  currentInvoiceItems = [];
  renderInvoiceItems();
  renderInvoices();
  renderDashboardRevenue();
});

document.getElementById("invoiceTable")?.addEventListener("click", (e) => {
  const paidBtn = e.target.closest("[data-paid]");
  const printBtn = e.target.closest("[data-print]");
  if (paidBtn) {
    const inv = db.invoices.find((i) => i.id === paidBtn.getAttribute("data-paid"));
    if (inv) inv.status = "paid";
    saveDB();
    renderInvoices();
    renderDashboardRevenue();
  } else if (printBtn) {
    const inv = db.invoices.find((i) => i.id === printBtn.getAttribute("data-print"));
    if (inv) printInvoice(inv);
  }
});

function printInvoice(inv) {
  const w = window.open("", "_blank", "width=480,height=640");
  if (!w) return;
  const itemsHtml = inv.items
    .map((i) => `<tr><td style="padding:6px 0;">${escapeHtml(i.name)}</td><td style="padding:6px 0;text-align:right;">${money(i.price)}</td></tr>`)
    .join("");
  w.document.write(`
    <html><head><title>${inv.number}</title></head>
    <body style="font-family:Arial,sans-serif;padding:24px;color:#0f172a;">
      <h2 style="margin-bottom:0;">${t("brand.name")}</h2>
      <p style="color:#5b6b82;margin-top:4px;">${t("footer.address")}</p>
      <hr />
      <p><strong>${t("bill.col.id")}:</strong> ${inv.number}</p>
      <p><strong>${t("bill.col.patient")}:</strong> ${escapeHtml(patientName(inv.patientId))}</p>
      <p><strong>${t("bill.col.date")}:</strong> ${inv.date}</p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;">${itemsHtml}</table>
      <hr />
      <p style="font-size:18px;font-weight:bold;text-align:right;">${t("bill.total")}: ${money(inv.total)}</p>
      <p style="text-align:right;">${t("bill.col.status")}: ${t("bill.status." + inv.status)}</p>
      <script>window.onload = () => window.print();</script>
    </body></html>
  `);
  w.document.close();
}

/* ============================================================
   DASHBOARD misc
============================================================ */
function renderDashboardRevenue() {
  const today = new Date().toISOString().slice(0, 10);
  const revenue = db.invoices
    .filter((inv) => inv.date === today && inv.status === "paid")
    .reduce((sum, inv) => sum + Number(inv.total || 0), 0);
  const el = document.getElementById("statRevenue");
  if (el) el.textContent = money(revenue);
  const lab = document.getElementById("statLab");
  if (lab) lab.textContent = 0; // no lab-order module in this demo yet
}

/* ============================================================
   INIT
============================================================ */
function renderAll() {
  refreshPatientSelects();
  renderPatients();
  renderAppointments();
  renderDentalChart();
  renderInvoiceItems();
  renderInvoices();
  renderDashboardRevenue();
}

document.addEventListener("DOMContentLoaded", () => {
  // Sensible defaults for the appointment date field
  const aDate = document.getElementById("aDate");
  if (aDate) aDate.value = new Date().toISOString().slice(0, 10);

  renderAll();

  // Always route through showView (even for the default) so the top-bar
  // title picks up data-i18n and renders in the currently selected language.
  const lastView = localStorage.getItem("qlinicos_last_view") || "dashboard";
  showView(lastView);
});

document.addEventListener("langchange", () => {
  renderAll();
  const active = document.querySelector(".view.active");
  if (active) {
    const name = active.id.replace("view-", "");
    const titleEl = document.querySelector("[data-view-title]");
    if (titleEl) titleEl.textContent = t(viewTitleKeys[name] || "");
  }
});
