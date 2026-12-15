/* =========================================================
   Nazoratchi (Admin) Sahifasi Logikasi — app.js
   ========================================================= */

// Google Apps Script Web App URL manzilini shu yerga qo'ying:
const API_URL = 'https://script.google.com/macros/s/AKfycbzk7sLivk9nIqV4ybg5QBCRS5YrGGEUKUlanWC4w8hRqSwFRTCb40ReumR0Ssvj7EnQ0Q/exec';

const CORRECT_PIN = '26260';
const AUTH_STORAGE_KEY = 'davomat_admin_auth';
const DEMO_STORAGE_KEY = 'davomat_demo_records_v1';

// PDF fayldan olingan 36 nafar xodim (namoyish/oflayn zaxira uchun)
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

const QUICK_CHIPS = {
  keldi: ['Öz vaqtida', 'Transport keçikdi', 'Ruxsat söragan'],
  ketdi: ['İş yakunlandi', 'Şifokorga javob oldi', 'Xizmat safari'],
  kelmadi: ['Sababli', 'Sababsiz', 'Kasal', "Ta'tilda"]
};

const state = {
  pinInput: '',
  selectedDate: getTodayStr(),
  employees: [],
  filter: 'all',
  search: '',
  modalTarget: null, // { emp, type }
  historyEmp: null,
  historyItems: []
};

const isDemoMode = () => !API_URL || API_URL === 'GOOGLE_APPS_SCRIPT_URL_BU_YERGA';

/* ---------- Boshlanish ---------- */
document.addEventListener('DOMContentLoaded', () => {
  initPinScreen();
  initAppControls();

  if (sessionStorage.getItem(AUTH_STORAGE_KEY) === '1') {
    unlockApp();
  }
});

/* ---------- PIN-kod Himoyasi ---------- */
function initPinScreen() {
  const keypad = document.querySelector('.pin-keypad');
  keypad.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.key) {
      appendPinDigit(btn.dataset.key);
    } else if (btn.dataset.action === 'clear') {
      state.pinInput = '';
      renderPinDots();
    } else if (btn.dataset.action === 'back') {
      state.pinInput = state.pinInput.slice(0, -1);
      renderPinDots();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (document.getElementById('pinScreen').classList.contains('hidden')) return;
    if (/^\d$/.test(e.key)) {
      appendPinDigit(e.key);
    } else if (e.key === 'Backspace') {
      state.pinInput = state.pinInput.slice(0, -1);
      renderPinDots();
    } else if (e.key === 'Escape') {
      state.pinInput = '';
      renderPinDots();
    }
  });
}

function appendPinDigit(digit) {
  if (state.pinInput.length >= CORRECT_PIN.length) return;
  state.pinInput += digit;
  document.getElementById('pinError').textContent = '';
  renderPinDots();

  if (state.pinInput.length === CORRECT_PIN.length) {
    if (state.pinInput === CORRECT_PIN) {
      sessionStorage.setItem(AUTH_STORAGE_KEY, '1');
      unlockApp();
    } else {
      const card = document.getElementById('pinCard');
      document.querySelectorAll('.pin-dot').forEach((d) => d.classList.add('error'));
      document.getElementById('pinError').textContent = "PIN-kod notöğri. Qayta urinib köring.";
      card.classList.remove('shake');
      void card.offsetWidth;
      card.classList.add('shake');
      setTimeout(() => {
        state.pinInput = '';
        renderPinDots();
      }, 450);
    }
  }
}

function renderPinDots() {
  const dots = document.querySelectorAll('.pin-dot');
  dots.forEach((dot, idx) => {
    dot.classList.toggle('filled', idx < state.pinInput.length);
    dot.classList.remove('error');
  });
}

function unlockApp() {
  document.getElementById('pinScreen').classList.add('hidden');
  document.getElementById('appMain').classList.remove('hidden');
  if (isDemoMode()) {
    document.getElementById('demoBanner').classList.remove('hidden');
  }
  loadDayData(state.selectedDate);
}

/* ---------- Boshqaruv Elementlari ---------- */
function initAppControls() {
  const datePicker = document.getElementById('datePicker');
  datePicker.value = state.selectedDate;
  updateHeaderDateLabel();

  datePicker.addEventListener('change', () => {
    if (!datePicker.value) return;
    state.selectedDate = datePicker.value;
    updateHeaderDateLabel();
    loadDayData(state.selectedDate);
  });

  document.getElementById('todayBtn').addEventListener('click', () => {
    state.selectedDate = getTodayStr();
    datePicker.value = state.selectedDate;
    updateHeaderDateLabel();
    loadDayData(state.selectedDate);
  });

  document.getElementById('refreshBtn').addEventListener('click', () => {
    loadDayData(state.selectedDate);
  });

  document.getElementById('lockBtn').addEventListener('click', () => {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    state.pinInput = '';
    renderPinDots();
    document.getElementById('appMain').classList.add('hidden');
    document.getElementById('pinScreen').classList.remove('hidden');
  });

  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearchBtn');
  searchInput.addEventListener('input', () => {
    state.search = searchInput.value.trim().toLowerCase();
    clearBtn.classList.toggle('hidden', !state.search);
    renderEmployeeList();
  });

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    state.search = '';
    clearBtn.classList.add('hidden');
    renderEmployeeList();
  });

  document.getElementById('summaryStrip').addEventListener('click', (e) => {
    const pill = e.target.closest('.summary-pill');
    if (!pill) return;
    state.filter = pill.dataset.filter;
    document.querySelectorAll('.summary-pill').forEach((p) => p.classList.toggle('active', p === pill));
    renderEmployeeList();
  });

  // Action modal hodisalari
  document.getElementById('closeActionModal').addEventListener('click', closeActionModal);
  document.getElementById('cancelActionBtn').addEventListener('click', closeActionModal);
  document.getElementById('actionModal').addEventListener('click', (e) => {
    if (e.target.id === 'actionModal') closeActionModal();
  });

  document.querySelector('.time-quick-row').addEventListener('click', (e) => {
    const btn = e.target.closest('.time-chip');
    if (!btn) return;
    const input = document.getElementById('actionTimeInput');
    if (btn.dataset.delta === 'now') {
      input.value = getNowTimeStr();
    } else {
      input.value = shiftTimeStr(input.value || getNowTimeStr(), parseInt(btn.dataset.delta, 10));
    }
  });

  document.getElementById('actionForm').addEventListener('submit', handleActionSave);

  // Tarix modali hodisalari
  document.getElementById('closeHistoryModal').addEventListener('click', closeHistoryModal);
  document.getElementById('historyModal').addEventListener('click', (e) => {
    if (e.target.id === 'historyModal') closeHistoryModal();
  });
}

function updateHeaderDateLabel() {
  const label = formatUzDate(state.selectedDate);
  const isToday = state.selectedDate === getTodayStr();
  document.getElementById('headerDateText').textContent = isToday ? `${label} (Bugun)` : label;
  document.getElementById('todayBtn').classList.toggle('active', isToday);
}

/* ---------- Ma'lumotlarni Yuklash (GET) ---------- */
async function loadDayData(dateStr) {
  showLoading("Ma'lumotlar yuklanmoqda...");
  try {
    if (isDemoMode()) {
      const store = readDemoStore();
      const dayRecs = store[dateStr] || {};
      state.employees = FALLBACK_EMPLOYEES.map((emp) => ({
        ...emp,
        attendance: dayRecs[emp.id] || null
      }));
    } else {
      const url = `${API_URL}?action=getData&date=${encodeURIComponent(dateStr)}`;
      const res = await fetch(url);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Ma'lumotlarni olib bölmadi");
      state.employees = data.employees || [];
    }
    updateSummaryCounters();
    renderEmployeeList();
  } catch (err) {
    showToast(`Xatolik: ${err.message}`, 'error');
  } finally {
    hideLoading();
  }
}

/* ---------- Hisoblagichlar va Ro'yxatni Chizish ---------- */
function updateSummaryCounters() {
  let keldi = 0;
  let ketdi = 0;
  let kelmadi = 0;

  state.employees.forEach((emp) => {
    const att = emp.attendance;
    if (!att) return;
    if (att.kelmadiHolati === 'Ha') {
      kelmadi++;
    } else {
      if (att.keldiVaqti) keldi++;
      if (att.ketdiVaqti) ketdi++;
    }
  });

  document.getElementById('cntAll').textContent = state.employees.length;
  document.getElementById('cntKeldi').textContent = keldi;
  document.getElementById('cntKetdi').textContent = ketdi;
  document.getElementById('cntKelmadi').textContent = kelmadi;
}

function renderEmployeeList() {
  const container = document.getElementById('employeeList');
  const filtered = state.employees.filter((emp) => {
    if (state.search && !emp.fio.toLowerCase().includes(state.search)) {
      return false;
    }
    const att = emp.attendance;
    if (state.filter === 'keldi') return att && att.kelmadiHolati !== 'Ha' && !!att.keldiVaqti;
    if (state.filter === 'ketdi') return att && att.kelmadiHolati !== 'Ha' && !!att.ketdiVaqti;
    if (state.filter === 'kelmadi') return att && att.kelmadiHolati === 'Ha';
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">Tanlangan mezon böyiça xodimlar topilmadi.</div>`;
    return;
  }

  container.innerHTML = filtered.map((emp, idx) => {
    const att = emp.attendance;
    const isAbsent = att && att.kelmadiHolati === 'Ha';
    const hasKeldi = !isAbsent && att && att.keldiVaqti;
    const hasKetdi = !isAbsent && att && att.ketdiVaqti;

    let cardClass = 'emp-card';
    if (isAbsent) cardClass += ' emp-card--absent';
    else if (hasKetdi) cardClass += ' emp-card--left';
    else if (hasKeldi) cardClass += ' emp-card--present';

    const badges = [];
    if (isAbsent) {
      badges.push(`<span class="badge badge--red">Kelmadi${att.kelmadiIzoh ? ` · <span class="badge-note">${escapeHtml(att.kelmadiIzoh)}</span>` : ''}</span>`);
    } else {
      if (hasKeldi) {
        badges.push(`<span class="badge badge--green">Keldi: ${escapeHtml(att.keldiVaqti)}${att.keldiIzoh ? ` · <span class="badge-note">${escapeHtml(att.keldiIzoh)}</span>` : ''}</span>`);
      }
      if (hasKetdi) {
        badges.push(`<span class="badge badge--blue">Ketdi: ${escapeHtml(att.ketdiVaqti)}${att.ketdiIzoh ? ` · <span class="badge-note">${escapeHtml(att.ketdiIzoh)}</span>` : ''}</span>`);
      }
      if (!hasKeldi && !hasKetdi) {
        badges.push(`<span class="badge badge--muted">Belgilanmagan</span>`);
      }
    }

    return `
      <article class="${cardClass}" data-emp-id="${escapeHtml(emp.id)}">
        <div class="emp-info">
          <div class="emp-num">${idx + 1}</div>
          <div class="emp-meta">
            <button type="button" class="emp-name-btn" data-open-history="${escapeHtml(emp.id)}" title="Davomat tarixini köriş">
              <span>${escapeHtml(emp.fio)}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
            </button>
            ${emp.lavozim ? `<div class="emp-role">${escapeHtml(emp.lavozim)}</div>` : ''}
            <div class="emp-badges">${badges.join('')}</div>
          </div>
        </div>

        <div class="emp-actions">
          <button type="button" class="act-btn act-btn--keldi ${hasKeldi ? 'is-active' : ''}" data-action="keldi" data-emp-id="${escapeHtml(emp.id)}">
            ${hasKeldi ? `✓ ${escapeHtml(att.keldiVaqti)}` : 'Keldi'}
          </button>
          <button type="button" class="act-btn act-btn--ketdi ${hasKetdi ? 'is-active' : ''}" data-action="ketdi" data-emp-id="${escapeHtml(emp.id)}">
            ${hasKetdi ? `✓ ${escapeHtml(att.ketdiVaqti)}` : 'Ketdi'}
          </button>
          <button type="button" class="act-btn act-btn--kelmadi ${isAbsent ? 'is-active' : ''}" data-action="kelmadi" data-emp-id="${escapeHtml(emp.id)}">
            ${isAbsent ? '✓ Kelmadi' : 'Kelmadi'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  container.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const emp = state.employees.find((x) => String(x.id) === String(btn.dataset.empId));
      if (emp) openActionModal(emp, btn.dataset.action);
    });
  });

  container.querySelectorAll('[data-open-history]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const emp = state.employees.find((x) => String(x.id) === String(btn.dataset.openHistory));
      if (emp) openHistoryModal(emp);
    });
  });
}

/* ---------- Keldi / Ketdi / Kelmadi Modali ---------- */
function openActionModal(emp, type) {
  state.modalTarget = { emp, type };
  const att = emp.attendance || {};
  const titleEl = document.getElementById('actionModalTitle');
  const subEl = document.getElementById('actionModalSub');
  const timeSection = document.getElementById('timeSection');
  const timeInput = document.getElementById('actionTimeInput');
  const noteInput = document.getElementById('actionNoteInput');
  const saveBtn = document.getElementById('saveActionBtn');
  const chipsLabel = document.getElementById('chipsLabel');

  subEl.textContent = `${emp.fio} • ${formatUzDate(state.selectedDate)}`;
  saveBtn.className = 'btn';

  if (type === 'keldi') {
    titleEl.textContent = 'Keliş vaqtini belgilaş';
    timeSection.classList.remove('hidden');
    timeInput.required = true;
    timeInput.value = att.keldiVaqti || getNowTimeStr();
    noteInput.value = att.keldiIzoh || '';
    noteInput.placeholder = 'Masalan: Transport keçikdi, Ruxsat söragan...';
    chipsLabel.textContent = 'Tezkor izohlar';
    saveBtn.classList.add('btn--green');
  } else if (type === 'ketdi') {
    titleEl.textContent = 'Ketiş vaqtini belgilaş';
    timeSection.classList.remove('hidden');
    timeInput.required = true;
    timeInput.value = att.ketdiVaqti || getNowTimeStr();
    noteInput.value = att.ketdiIzoh || '';
    noteInput.placeholder = 'Masalan: İş yakunlandi, Şifokorga javob oldi...';
    chipsLabel.textContent = 'Tezkor izohlar';
    saveBtn.classList.add('btn--primary');
  } else {
    titleEl.textContent = 'Kelmaganlik sababini kiritiş';
    timeSection.classList.add('hidden');
    timeInput.required = false;
    noteInput.value = att.kelmadiIzoh || '';
    noteInput.placeholder = 'Sababni tanlang yoki qölda yozing...';
    chipsLabel.textContent = 'Sababni tanlang';
    saveBtn.classList.add('btn--red');
  }

  renderQuickChips(QUICK_CHIPS[type] || [], noteInput);
  document.getElementById('actionModal').classList.remove('hidden');
}

function renderQuickChips(chips, noteInput) {
  const wrap = document.getElementById('quickChips');
  wrap.innerHTML = chips.map((label) => {
    const selected = noteInput.value.trim() === label ? 'selected' : '';
    return `<button type="button" class="reason-chip ${selected}" data-chip="${escapeHtml(label)}">${escapeHtml(label)}</button>`;
  }).join('');

  wrap.querySelectorAll('.reason-chip').forEach((chipBtn) => {
    chipBtn.addEventListener('click', () => {
      const val = chipBtn.dataset.chip;
      wrap.querySelectorAll('.reason-chip').forEach((b) => b.classList.remove('selected'));
      chipBtn.classList.add('selected');
      noteInput.value = val;
    });
  });
}

function closeActionModal() {
  document.getElementById('actionModal').classList.add('hidden');
  state.modalTarget = null;
}

async function handleActionSave(e) {
  e.preventDefault();
  if (!state.modalTarget) return;

  const { emp, type } = state.modalTarget;
  const timeVal = document.getElementById('actionTimeInput').value.trim();
  const noteVal = document.getElementById('actionNoteInput').value.trim();

  const payload = {
    action: 'saveAttendance',
    date: state.selectedDate,
    empId: emp.id,
    fio: emp.fio,
    type
  };

  if (type === 'keldi') {
    payload.keldiVaqti = timeVal || getNowTimeStr();
    payload.keldiIzoh = noteVal;
  } else if (type === 'ketdi') {
    payload.ketdiVaqti = timeVal || getNowTimeStr();
    payload.ketdiIzoh = noteVal;
  } else {
    payload.kelmadiHolati = 'Ha';
    payload.kelmadiIzoh = noteVal || 'Sababli';
  }

  const saved = await postAttendance(payload);
  if (saved) {
    closeActionModal();
    const targetEmp = state.employees.find((x) => String(x.id) === String(emp.id));
    if (targetEmp) {
      targetEmp.attendance = saved;
    }
    updateSummaryCounters();
    renderEmployeeList();
    showToast(`${emp.fio} — ma'lumot saqlandi!`, 'success');
  }
}

/* ---------- Xodim Davomat Tarixi Modali ---------- */
async function openHistoryModal(emp) {
  state.historyEmp = emp;
  document.getElementById('historyModalTitle').textContent = emp.fio;
  document.getElementById('historyModalSub').textContent = emp.lavozim || 'Barça ötgan kunlar böyiça davomat tarixi';
  document.getElementById('historyStats').innerHTML = '';
  document.getElementById('historyBody').innerHTML = '';
  document.getElementById('historyModal').classList.remove('hidden');

  await loadEmployeeHistory(emp.id);
}

async function loadEmployeeHistory(empId) {
  showLoading('Tarix yuklanmoqda...');
  try {
    let history = [];
    if (isDemoMode()) {
      const store = readDemoStore();
      Object.keys(store).forEach((dateKey) => {
        if (store[dateKey] && store[dateKey][empId]) {
          history.push(store[dateKey][empId]);
        }
      });
      history.sort((a, b) => b.sana.localeCompare(a.sana));
    } else {
      const url = `${API_URL}?action=getHistory&empId=${encodeURIComponent(empId)}`;
      const res = await fetch(url);
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || 'Tarixni yuklab bölmadi');
      history = data.history || [];
    }
    state.historyItems = history;
    renderHistoryModal();
  } catch (err) {
    showToast(`Xatolik: ${err.message}`, 'error');
  } finally {
    hideLoading();
  }
}

function renderHistoryModal() {
  const items = state.historyItems;
  const totalDays = items.length;
  const presentDays = items.filter((r) => r.kelmadiHolati !== 'Ha' && (r.keldiVaqti || r.ketdiVaqti)).length;
  const absentDays = items.filter((r) => r.kelmadiHolati === 'Ha').length;

  document.getElementById('historyStats').innerHTML = `
    <div class="history-stat"><strong>${totalDays}</strong><span>Jami qaydlar</span></div>
    <div class="history-stat"><strong style="color:var(--green)">${presentDays}</strong><span>Kelgan kunlar</span></div>
    <div class="history-stat"><strong style="color:var(--red)">${absentDays}</strong><span>Kelmagan kunlar</span></div>
  `;

  const body = document.getElementById('historyBody');
  if (items.length === 0) {
    body.innerHTML = `<div class="empty-state">Uşbu xodim uçun hali davomat tarixi mavjud emas.</div>`;
    return;
  }

  body.innerHTML = items.map((rec, idx) => {
    const isAbsent = rec.kelmadiHolati === 'Ha';
    const badges = isAbsent
      ? `<span class="badge badge--red">Kelmadi${rec.kelmadiIzoh ? `: ${escapeHtml(rec.kelmadiIzoh)}` : ''}</span>`
      : `
        ${rec.keldiVaqti ? `<span class="badge badge--green">Keldi: ${escapeHtml(rec.keldiVaqti)}${rec.keldiIzoh ? ` (${escapeHtml(rec.keldiIzoh)})` : ''}</span>` : ''}
        ${rec.ketdiVaqti ? `<span class="badge badge--blue">Ketdi: ${escapeHtml(rec.ketdiVaqti)}${rec.ketdiIzoh ? ` (${escapeHtml(rec.ketdiIzoh)})` : ''}</span>` : ''}
      `;

    return `
      <div class="history-item" data-history-idx="${idx}">
        <div class="history-item-top">
          <span class="history-date">${formatUzDate(rec.sana)}</span>
          <button type="button" class="btn-xs" data-toggle-edit="${idx}">Tahrirlaş</button>
        </div>
        <div class="emp-badges">${badges || '<span class="badge badge--muted">Böş qayd</span>'}</div>

        <form class="history-edit-box hidden" data-edit-form="${idx}">
          <label class="checkbox-row">
            <input type="checkbox" name="isAbsent" ${isAbsent ? 'checked' : ''} />
            <span>Kelmadi deb belgilaş</span>
          </label>
          <div class="edit-times-wrap ${isAbsent ? 'hidden' : ''}">
            <div class="edit-grid-2">
              <div>
                <label class="form-label">Keldi vaqti</label>
                <input type="time" name="keldiVaqti" class="input-sm" value="${escapeHtml(rec.keldiVaqti || '')}" />
              </div>
              <div>
                <label class="form-label">Ketdi vaqti</label>
                <input type="time" name="ketdiVaqti" class="input-sm" value="${escapeHtml(rec.ketdiVaqti || '')}" />
              </div>
            </div>
            <div class="edit-grid-2">
              <input type="text" name="keldiIzoh" class="input-sm" placeholder="Keldi izohi" value="${escapeHtml(rec.keldiIzoh || '')}" />
              <input type="text" name="ketdiIzoh" class="input-sm" placeholder="Ketdi izohi" value="${escapeHtml(rec.ketdiIzoh || '')}" />
            </div>
          </div>
          <div class="edit-absent-wrap ${isAbsent ? '' : 'hidden'}" style="margin-bottom:8px;">
            <input type="text" name="kelmadiIzoh" class="input-sm" placeholder="Kelmaganlik sababi" value="${escapeHtml(rec.kelmadiIzoh || '')}" />
          </div>
          <div style="display:flex; gap:8px; justify-content:flex-end;">
            <button type="button" class="btn-xs" data-cancel-edit="${idx}">Bekor</button>
            <button type="submit" class="btn-xs" style="background:var(--primary); color:#fff; border-color:var(--primary);">Saqlaş</button>
          </div>
        </form>
      </div>
    `;
  }).join('');

  body.querySelectorAll('[data-toggle-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const form = body.querySelector(`[data-edit-form="${btn.dataset.toggleEdit}"]`);
      form.classList.toggle('hidden');
    });
  });

  body.querySelectorAll('[data-cancel-edit]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const form = body.querySelector(`[data-edit-form="${btn.dataset.cancelEdit}"]`);
      form.classList.add('hidden');
    });
  });

  body.querySelectorAll('[data-edit-form]').forEach((form) => {
    const idx = parseInt(form.dataset.editForm, 10);
    const checkbox = form.querySelector('input[name="isAbsent"]');
    const timesWrap = form.querySelector('.edit-times-wrap');
    const absentWrap = form.querySelector('.edit-absent-wrap');

    checkbox.addEventListener('change', () => {
      timesWrap.classList.toggle('hidden', checkbox.checked);
      absentWrap.classList.toggle('hidden', !checkbox.checked);
    });

    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const rec = state.historyItems[idx];
      const payload = {
        action: 'saveAttendance',
        date: rec.sana,
        empId: state.historyEmp.id,
        fio: state.historyEmp.fio,
        type: 'edit',
        kelmadiHolati: checkbox.checked ? 'Ha' : "Yo'q",
        kelmadiIzoh: form.querySelector('input[name="kelmadiIzoh"]').value.trim(),
        keldiVaqti: form.querySelector('input[name="keldiVaqti"]').value.trim(),
        keldiIzoh: form.querySelector('input[name="keldiIzoh"]').value.trim(),
        ketdiVaqti: form.querySelector('input[name="ketdiVaqti"]').value.trim(),
        ketdiIzoh: form.querySelector('input[name="ketdiIzoh"]').value.trim()
      };

      const saved = await postAttendance(payload);
      if (saved) {
        state.historyItems[idx] = saved;
        renderHistoryModal();
        if (rec.sana === state.selectedDate) {
          const targetEmp = state.employees.find((x) => String(x.id) === String(state.historyEmp.id));
          if (targetEmp) {
            targetEmp.attendance = saved;
            updateSummaryCounters();
            renderEmployeeList();
          }
        }
        showToast('Tarixdagi qayd yangilandi!', 'success');
      }
    });
  });
}

function closeHistoryModal() {
  document.getElementById('historyModal').classList.add('hidden');
  state.historyEmp = null;
}

/* ---------- Ma'lumot Yuborish (POST) ---------- */
async function postAttendance(payload) {
  showLoading('Saqlanmoqda...');
  try {
    if (isDemoMode()) {
      const store = readDemoStore();
      if (!store[payload.date]) store[payload.date] = {};
      const prev = store[payload.date][payload.empId] || {
        id: Date.now(),
        sana: payload.date,
        xodimId: payload.empId,
        fio: payload.fio,
        keldiVaqti: '',
        keldiIzoh: '',
        ketdiVaqti: '',
        ketdiIzoh: '',
        kelmadiHolati: "Yo'q",
        kelmadiIzoh: ''
      };

      const updated = { ...prev, yangilanganVaqt: new Date().toISOString() };
      if (payload.type === 'keldi') {
        updated.keldiVaqti = payload.keldiVaqti;
        updated.keldiIzoh = payload.keldiIzoh;
        updated.kelmadiHolati = "Yo'q";
        updated.kelmadiIzoh = '';
      } else if (payload.type === 'ketdi') {
        updated.ketdiVaqti = payload.ketdiVaqti;
        updated.ketdiIzoh = payload.ketdiIzoh;
        updated.kelmadiHolati = "Yo'q";
        updated.kelmadiIzoh = '';
      } else if (payload.type === 'kelmadi') {
        updated.keldiVaqti = '';
        updated.keldiIzoh = '';
        updated.ketdiVaqti = '';
        updated.ketdiIzoh = '';
        updated.kelmadiHolati = 'Ha';
        updated.kelmadiIzoh = payload.kelmadiIzoh;
      } else {
        if (payload.kelmadiHolati === 'Ha') {
          updated.keldiVaqti = '';
          updated.keldiIzoh = '';
          updated.ketdiVaqti = '';
          updated.ketdiIzoh = '';
          updated.kelmadiHolati = 'Ha';
          updated.kelmadiIzoh = payload.kelmadiIzoh;
        } else {
          updated.keldiVaqti = payload.keldiVaqti;
          updated.keldiIzoh = payload.keldiIzoh;
          updated.ketdiVaqti = payload.ketdiVaqti;
          updated.ketdiIzoh = payload.ketdiIzoh;
          updated.kelmadiHolati = "Yo'q";
          updated.kelmadiIzoh = '';
        }
      }

      store[payload.date][payload.empId] = updated;
      localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(store));
      return updated;
    }

    // CORS preflight bo'lmasligi uchun text/plain ishlatiladi
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || 'Saqlaşda xatolik yuz berdi');
    return data.record;
  } catch (err) {
    showToast(`Saqlaşda xatolik: ${err.message}`, 'error');
    return null;
  } finally {
    hideLoading();
  }
}

/* ---------- Yordamchi Funksiyalar ---------- */
function readDemoStore() {
  try {
    return JSON.parse(localStorage.getItem(DEMO_STORAGE_KEY) || '{}');
  } catch (_) {
    return {};
  }
}

function getTodayStr() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getNowTimeStr() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function shiftTimeStr(timeStr, deltaMin) {
  const [h, m] = timeStr.split(':').map(Number);
  let total = (h * 60 + m + deltaMin) % (24 * 60);
  if (total < 0) total += 24 * 60;
  const nh = String(Math.floor(total / 60)).padStart(2, '0');
  const nm = String(total % 60).padStart(2, '0');
  return `${nh}:${nm}`;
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
