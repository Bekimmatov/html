/* =========================================================
   Rahbar Dashboardi Logikasi (Faqat köriş / Read-Only) — dashboard.js
   ========================================================= */

// Google Apps Script Web App URL manzilini shu yerga qo'ying:
const API_URL = 'https://script.google.com/macros/s/AKfycbzk7sLivk9nIqV4ybg5QBCRS5YrGGEUKUlanWC4w8hRqSwFRTCb40ReumR0Ssvj7EnQ0Q/exec';
const DEMO_STORAGE_KEY = 'davomat_demo_records_v1';

// PDF fayldan olingan 36 nafar xodim (namoyish zaxira ro'yxati)
const FALLBACK_EMPLOYEES = [
  "Açilova Ma'rifat",
  "Amanboyev Siroj",
  "Aminova Benazir",
  "Artiqova Maqsuda",
  "Atajonova Yayra",
  "Azatboyeva Komila",
  "Bekçanova Rayxon",
  "Bekçonova Nilufar",
  "Bobojonov Töyçibek",
  "Dösyozova Nilufar",
  "Eşniyozov Raşid",
  "Hasanov Dilşod",
  "Jumatova Marxabo",
  "Karimova Yulduz",
  "Maşaripov Umrbek",
  "Matqurbonova Xurşida",
  "Olimov Jasur",
  "Omonova Maxfuza",
  "Örozova Nodira",
  "Otajonova Gulnora",
  "Otajonova Muattar",
  "Polvonova Laylo",
  "Polvonova Lobar",
  "Polvonova Şaxlo",
  "Qodirova Röza",
  "Şamuratova Nodira",
  "Sapoqova Şoira",
  "Şerjonova Gulhayo",
  "Tajiboyev Şohzod",
  "Tajiboyeva Surayyo",
  "Tajimova Dildora",
  "Törayeva Dilorom",
  "Tursunova Gulyor",
  "Xalmanov Odilbek",
  "Yayilganova Sevara",
  "Zaripova Indira"
].map((fio, idx) => ({ id: String(idx + 1), fio, lavozim: '', holat: 'Faol' }));

const dashState = {
  selectedDate: getOffsetDateStr(0),
  employees: [],
  activeTab: 'all',
  search: ''
};

const isDemoMode = () => !API_URL || API_URL === 'GOOGLE_APPS_SCRIPT_URL_BU_YERGA';

document.addEventListener('DOMContentLoaded', () => {
  if (isDemoMode()) {
    document.getElementById('dashDemoBanner').classList.remove('hidden');
  }

  const datePicker = document.getElementById('dashDatePicker');
  datePicker.value = dashState.selectedDate;
  syncQuickDateButtons();

  datePicker.addEventListener('change', () => {
    if (!datePicker.value) return;
    dashState.selectedDate = datePicker.value;
    syncQuickDateButtons();
    loadDashboardData(dashState.selectedDate);
  });

  document.getElementById('btnToday').addEventListener('click', () => {
    dashState.selectedDate = getOffsetDateStr(0);
    datePicker.value = dashState.selectedDate;
    syncQuickDateButtons();
    loadDashboardData(dashState.selectedDate);
  });

  document.getElementById('btnYesterday').addEventListener('click', () => {
    dashState.selectedDate = getOffsetDateStr(-1);
    datePicker.value = dashState.selectedDate;
    syncQuickDateButtons();
    loadDashboardData(dashState.selectedDate);
  });

  document.getElementById('dashRefreshBtn').addEventListener('click', () => {
    loadDashboardData(dashState.selectedDate);
  });

  document.getElementById('dashSearchInput').addEventListener('input', (e) => {
    dashState.search = e.target.value.trim().toLowerCase();
    renderDashboardList();
  });

  document.getElementById('dashTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.tab-btn');
    if (!btn) return;
    dashState.activeTab = btn.dataset.tab;
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderDashboardList();
  });

  loadDashboardData(dashState.selectedDate);
});

function syncQuickDateButtons() {
  const today = getOffsetDateStr(0);
  const yesterday = getOffsetDateStr(-1);
  document.getElementById('btnToday').classList.toggle('active', dashState.selectedDate === today);
  document.getElementById('btnYesterday').classList.toggle('active', dashState.selectedDate === yesterday);
  document.getElementById('dashSubtitle').textContent = `${formatUzDate(dashState.selectedDate)} • Faqat köriş rejimi`;
}

async function loadDashboardData(dateStr) {
  showLoading("Ma'lumotlar yuklanmoqda...");
  try {
    if (isDemoMode()) {
      const store = readDemoStore();
      const dayRecs = store[dateStr] || {};
      dashState.employees = FALLBACK_EMPLOYEES.map((emp) => ({
        ...emp,
        attendance: dayRecs[emp.id] || null
      }));
    } else {
      const url = `${API_URL}?action=getData&date=${encodeURIComponent(dateStr)}`;
      const res = await fetch(url);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Ma'lumotlarni olib bölmadi");
      dashState.employees = data.employees || [];
    }
    renderKpis();
    renderDashboardList();
  } catch (err) {
    showToast(`Xatolik: ${err.message}`, 'error');
  } finally {
    hideLoading();
  }
}

function renderKpis() {
  const total = dashState.employees.length;
  let present = 0;
  let left = 0;
  let inOffice = 0;
  let absent = 0;
  let pending = 0;

  dashState.employees.forEach((emp) => {
    const att = emp.attendance;
    if (!att || (att.kelmadiHolati !== 'Ha' && !att.keldiVaqti && !att.ketdiVaqti)) {
      pending++;
      return;
    }
    if (att.kelmadiHolati === 'Ha') {
      absent++;
      return;
    }
    if (att.keldiVaqti || att.ketdiVaqti) {
      present++;
      if (att.ketdiVaqti) left++;
      else inOffice++;
    }
  });

  const presentPct = total > 0 ? Math.round((present / total) * 100) : 0;
  const absentPct = total > 0 ? Math.round((absent / total) * 100) : 0;

  document.getElementById('kpiTotal').textContent = total;
  document.getElementById('kpiPending').textContent = `Belgilanmagan: ${pending}`;

  document.getElementById('kpiPresent').textContent = present;
  document.getElementById('kpiPresentPct').textContent = `${presentPct}% qatnaşiş`;
  document.getElementById('kpiBarFill').style.width = `${presentPct}%`;

  document.getElementById('kpiInOffice').textContent = `${inOffice} / ${left}`;
  document.getElementById('kpiLeftSub').textContent = `İşda: ${inOffice} • Ketgan: ${left}`;

  document.getElementById('kpiAbsent').textContent = absent;
  document.getElementById('kpiAbsentPct').textContent = `${absentPct}% jami tarkibdan`;

  document.getElementById('tabAll').textContent = total;
  document.getElementById('tabKelganlar').textContent = present;
  document.getElementById('tabKetganlar').textContent = left;
  document.getElementById('tabKelmaganlar').textContent = absent;
}

function renderDashboardList() {
  const filtered = dashState.employees.filter((emp) => {
    if (dashState.search && !emp.fio.toLowerCase().includes(dashState.search)) {
      return false;
    }
    const att = emp.attendance;
    const isAbsent = att && att.kelmadiHolati === 'Ha';
    const hasKeldi = !isAbsent && att && (att.keldiVaqti || att.ketdiVaqti);
    const hasKetdi = !isAbsent && att && att.ketdiVaqti;

    if (dashState.activeTab === 'kelganlar') return !!hasKeldi;
    if (dashState.activeTab === 'ketganlar') return !!hasKetdi;
    if (dashState.activeTab === 'kelmaganlar') return !!isAbsent;
    return true;
  });

  const tbody = document.getElementById('dashTableBody');
  const mobileList = document.getElementById('dashMobileList');

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:32px; color:var(--text-muted);">Ma'lumot topilmadi.</td></tr>`;
    mobileList.innerHTML = `<div class="empty-state">Tanlangan bölim böyiça xodimlar topilmadi.</div>`;
    return;
  }

  tbody.innerHTML = filtered.map((emp, idx) => {
    const info = getStatusMeta(emp.attendance);
    const att = emp.attendance || {};
    return `
      <tr>
        <td style="color:var(--text-muted); font-weight:600;">${idx + 1}</td>
        <td>
          <strong>${escapeHtml(emp.fio)}</strong>
          ${emp.lavozim ? `<span class="cell-note">${escapeHtml(emp.lavozim)}</span>` : ''}
        </td>
        <td><span class="badge ${info.badgeClass}">${info.label}</span></td>
        <td>
          ${info.isAbsent ? '—' : (att.keldiVaqti ? `<strong>${escapeHtml(att.keldiVaqti)}</strong>` : '—')}
          ${!info.isAbsent && att.keldiIzoh ? `<span class="cell-note">${escapeHtml(att.keldiIzoh)}</span>` : ''}
        </td>
        <td>
          ${info.isAbsent ? '—' : (att.ketdiVaqti ? `<strong>${escapeHtml(att.ketdiVaqti)}</strong>` : '—')}
          ${!info.isAbsent && att.ketdiIzoh ? `<span class="cell-note">${escapeHtml(att.ketdiIzoh)}</span>` : ''}
        </td>
        <td>${info.isAbsent ? escapeHtml(att.kelmadiIzoh || 'Sabab körsatilmagan') : '—'}</td>
      </tr>
    `;
  }).join('');

  mobileList.innerHTML = filtered.map((emp, idx) => {
    const info = getStatusMeta(emp.attendance);
    const att = emp.attendance || {};
    return `
      <article class="dash-card">
        <div class="dash-card-head">
          <div>
            <strong>${idx + 1}. ${escapeHtml(emp.fio)}</strong>
            ${emp.lavozim ? `<div class="emp-role">${escapeHtml(emp.lavozim)}</div>` : ''}
          </div>
          <span class="badge ${info.badgeClass}">${info.label}</span>
        </div>
        ${info.isAbsent
          ? `<div style="font-size:0.85rem; color:var(--red-text); padding-top:6px; border-top:1px solid var(--border);">Sabab: <strong>${escapeHtml(att.kelmadiIzoh || 'Körsatilmagan')}</strong></div>`
          : `
            <div class="dash-card-times">
              <div>
                <div style="color:var(--text-muted); font-size:0.76rem;">Keldi</div>
                <strong>${att.keldiVaqti ? escapeHtml(att.keldiVaqti) : '—'}</strong>
                ${att.keldiIzoh ? `<span class="cell-note">${escapeHtml(att.keldiIzoh)}</span>` : ''}
              </div>
              <div>
                <div style="color:var(--text-muted); font-size:0.76rem;">Ketdi</div>
                <strong>${att.ketdiVaqti ? escapeHtml(att.ketdiVaqti) : '—'}</strong>
                ${att.ketdiIzoh ? `<span class="cell-note">${escapeHtml(att.ketdiIzoh)}</span>` : ''}
              </div>
            </div>
          `
        }
      </article>
    `;
  }).join('');
}

function getStatusMeta(att) {
  if (!att) {
    return { label: 'Kutilmoqda', badgeClass: 'badge--muted', isAbsent: false };
  }
  if (att.kelmadiHolati === 'Ha') {
    return { label: 'Kelmadi', badgeClass: 'badge--red', isAbsent: true };
  }
  if (att.ketdiVaqti) {
    return { label: 'Ketgan', badgeClass: 'badge--blue', isAbsent: false };
  }
  if (att.keldiVaqti) {
    return { label: 'İşda', badgeClass: 'badge--green', isAbsent: false };
  }
  return { label: 'Kutilmoqda', badgeClass: 'badge--muted', isAbsent: false };
}

/* ---------- Yordamchi Funksiyalar ---------- */
function readDemoStore() {
  try {
    return JSON.parse(localStorage.getItem(DEMO_STORAGE_KEY) || '{}');
  } catch (_) {
    return {};
  }
}

function getOffsetDateStr(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function formatUzDate(isoDate) {
  if (!isoDate) return '';
  const months = [
    'yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun',
    'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'
  ];
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const y = parts[0];
  const mIdx = parseInt(parts[1], 10) - 1;
  const d = parseInt(parts[2], 10);
  return `${d}-${months[mIdx] || parts[1]}, ${y}-yil`;
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showLoading(text) {
  document.getElementById('loadingText').textContent = text || 'Yuklanmoqda...';
  document.getElementById('loadingOverlay').classList.remove('hidden');
}

function hideLoading() {
  document.getElementById('loadingOverlay').classList.add('hidden');
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const el = document.createElement('div');
  el.className = `toast toast--${type}`;
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.25s ease';
    setTimeout(() => el.remove(), 260);
  }, 2800);
}
