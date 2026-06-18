// =========================================================================
// ====== VIEW: DISPATCH (تخصیص، برچسب‌گذاری و فیلترهای اکسلی با سورت) ======
// =========================================================================
function getDispatch() {
  const activeWh = appState.projects.find(p => p.id === appState.activeWarehouseId) || appState.projects[0];
  const targetWorkers = appState.users.filter(u => u.role === 'انباردار میدانی' || u.role === 'سرپرست اجرا');

  return `
  <div class="space-y-5">
    <div class="p-5 bg-white rounded-2xl border border-slate-200 shadow-sm">
      <div class="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-5">
        <div>
          <h3 class="font-black text-slate-800 text-sm">تخصیص پیشرفته و هدایت رکوردها (انبار: ${activeWh.name})</h3>
          <p class="text-[10px] text-slate-400 mt-1">تگ‌گذاری گروهی، فیلتر و سورت‌های شبیه اکسل برای مدیریت دقیق داده‌ها.</p>
        </div>
        <button onclick="executeBatchLabelPrint()" class="px-3 py-2 rounded-xl bg-slate-800 text-white text-xs font-bold shadow-md hover:bg-slate-900 transition-all">
          چاپ لیبل منتخب‌ها
        </button>
      </div>

      <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl flex flex-wrap lg:flex-nowrap items-center gap-3 relative">
        <div class="flex items-center gap-2 border-l border-slate-200 pl-3 shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-indigo-500"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/></svg>
          <span class="text-xs font-bold text-slate-700">عملیات گروهی:</span>
        </div>

        <div class="relative tag-dropdown-container w-full lg:w-64">
          <button onclick="toggleTagDropdown()" class="w-full bg-white border border-slate-300 px-3 py-2 rounded-lg text-xs text-right flex justify-between items-center outline-none">
            <span id="tag-dropdown-label" class="text-slate-500 font-medium truncate ml-2">انتخاب تگ‌های رهگیری...</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="shrink-0"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>
          <div id="tag-dropdown-menu" class="hidden absolute top-full right-0 mt-1 w-72 bg-white rounded-xl shadow-xl border border-slate-200 z-[60] flex flex-col overflow-hidden">
            <div class="p-2 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
              <input type="text" id="new-tag-input" placeholder="ایجاد تگ جدید..." class="flex-1 px-2.5 py-1.5 text-xs border border-slate-200 rounded-md outline-none">
              <button onclick="addNewTag()" class="bg-indigo-600 text-white p-1.5 rounded-md hover:bg-indigo-700 transition-colors">+</button>
            </div>
            <div class="p-2 max-h-48 overflow-y-auto" id="tag-checkbox-list"></div>
          </div>
        </div>

        <select id="batch-worker-select" class="w-full lg:w-48 bg-white border border-slate-300 px-3 py-2 rounded-lg text-xs text-slate-700 outline-none appearance-none cursor-pointer">
          <option value="">-- تیم شمارشگر --</option>
          ${targetWorkers.map(w => `<option value="${w.name}">${w.name} (${w.role})</option>`).join('')}
        </select>
        <div class="flex-1"></div>
        <button onclick="executeBatchDispatch()" class="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-indigo-700 transition-colors shrink-0">
          اعمال روی منتخب‌ها
        </button>
      </div>
    </div>

    <div class="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
      <div class="p-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 flex-wrap gap-3">
        <div class="flex items-center gap-3">
          <h4 class="font-bold text-slate-700 text-xs">لیست رکوردها</h4>
          <span id="table-record-count" class="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">0 رکورد</span>
        </div>
        <div class="relative col-visibility-container">
          <button onclick="toggleColMenu()" class="flex items-center gap-1.5 bg-white border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-50">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3h18v18H3z"/><path d="M9 3v18"/><path d="M15 3v18"/></svg>
            انتخاب ستون‌ها
          </button>
          <div id="col-visibility-menu" class="hidden absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-xl border border-slate-200 z-[60] p-2 max-h-64 overflow-y-auto">
            ${DISPATCH_COLUMNS.map(col => `
              <label class="flex items-center gap-2 p-1.5 hover:bg-slate-50 rounded cursor-pointer">
                <input type="checkbox" onchange="toggleColumnVis('${col.key}')" class="rounded text-indigo-600 focus:ring-0" ${appState.dispatchSettings.visibleCols.includes(col.key) ? 'checked' : ''}>
                <span class="text-xs text-slate-700 font-medium">${col.label}</span>
              </label>
            `).join('')}
          </div>
        </div>
      </div>
      <div id="dispatch-table-container" class="overflow-x-auto min-h-[300px]"></div>
    </div>
  </div>`;
}

// ------ DISPATCH TABLE RENDERING & FILTERING & SORT ------
function renderDispatchTable() {
  const container = document.getElementById('dispatch-table-container');
  if (!container) return;

  let displayRecords = appState.records.filter(r => r.project === appState.activeWarehouseId);
  const activeFilters = appState.dispatchSettings.filters;
  
  Object.keys(activeFilters).forEach(colKey => {
    const selectedVals = activeFilters[colKey];
    if (selectedVals && selectedVals.length > 0) {
      displayRecords = displayRecords.filter(r => {
        if (colKey === 'tag' && r.tag) {
           const recordTags = r.tag.split('،').map(t=>t.trim());
           return selectedVals.some(v => recordTags.includes(v));
        }
        return selectedVals.includes(String(r[colKey] || ''));
      });
    }
  });

  const sortState = appState.dispatchSettings.sort;
  if (sortState && sortState.key) {
    displayRecords.sort((a, b) => {
      let valA = a[sortState.key] || '';
      let valB = b[sortState.key] || '';
      if (sortState.key === 'qty') { valA = Number(valA) || 0; valB = Number(valB) || 0; } 
      else { valA = String(valA).toLowerCase(); valB = String(valB).toLowerCase(); }
      if (valA < valB) return sortState.dir === 'asc' ? -1 : 1;
      if (valA > valB) return sortState.dir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  document.getElementById('table-record-count').textContent = `${displayRecords.length} رکورد`;
  const visibleColDefs = DISPATCH_COLUMNS.filter(col => appState.dispatchSettings.visibleCols.includes(col.key));

  let html = `<table class="w-full text-right border-collapse text-xs"><thead><tr class="bg-slate-100 text-[10px] font-bold text-slate-600 border-b-2 border-slate-200">
      <th class="py-2.5 px-3 text-center w-10"><input type="checkbox" class="rounded" onchange="toggleSelectAllRecords(this)"></th>`;

  visibleColDefs.forEach(col => {
    const isFiltered = activeFilters[col.key] && activeFilters[col.key].length > 0;
    const isSorted = sortState && sortState.key === col.key;
    html += `<th class="py-2.5 px-3 whitespace-nowrap"><div class="flex items-center justify-between gap-2 relative filter-dropdown-container">
      <span class="${isSorted ? 'text-indigo-700 font-black' : ''}">${col.label} ${isSorted ? (sortState.dir === 'asc' ? '↓' : '↑') : ''}</span>
      <button onclick="openFilterMenu(event, '${col.key}')" class="p-1 rounded transition-colors ${isFiltered ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:bg-slate-200'}">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="${isFiltered?'currentColor':'none'}" stroke="currentColor" stroke-width="2.5"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
      </button></div></th>`;
  });

  html += `</tr></thead><tbody class="divide-y divide-slate-100">`;

  if (displayRecords.length === 0) {
    html += `<tr><td colspan="${visibleColDefs.length + 1}" class="py-10 text-center text-slate-400">هیچ رکوردی یافت نشد.</td></tr>`;
  } else {
    displayRecords.forEach(r => {
      html += `<tr class="hover:bg-indigo-50/30 transition-colors"><td class="py-2.5 px-3 text-center"><input type="checkbox" class="record-checkbox rounded text-indigo-600" value="${r.id}"></td>`;
      visibleColDefs.forEach(col => {
        let val = r[col.key] || '-';
        if (col.key === 'tag' && r.tag) val = r.tag.split('،').map(t => `<span class="bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded text-[9px] font-bold ml-1">${t.trim()}</span>`).join('');
        if (col.key === 'status') val = `<span class="text-[10px] px-1.5 py-0.5 rounded-full ${r.status==='تکمیل شده'?'bg-emerald-100 text-emerald-700':r.status==='در حال شمارش'?'bg-amber-100 text-amber-700':'bg-slate-100 text-slate-600'} font-bold">${r.status}</span>`;
        if (col.key === 'id') val = `<span class="font-mono text-slate-500">${val}</span>`;
        if (col.key === 'mesc') val = `<span class="font-mono font-bold text-indigo-600">${val}</span>`;
        html += `<td class="py-2.5 px-3 font-medium text-slate-700 max-w-[200px] truncate" title="${r[col.key]||''}">${val}</td>`;
      });
      html += `</tr>`;
    });
  }

  html += `</tbody></table>`;
  container.innerHTML = html;
  renderTagDropdownList();
}

function openFilterMenu(event, colKey) {
  event.stopPropagation();
  document.querySelectorAll('.filter-menu').forEach(el => el.remove());

  const allRecords = appState.records.filter(r => r.project === appState.activeWarehouseId);
  let uniqueVals = new Set();
  allRecords.forEach(r => {
    let val = r[colKey];
    if (val) { if (colKey === 'tag') val.split('،').forEach(t => uniqueVals.add(t.trim())); else uniqueVals.add(String(val)); } 
    else uniqueVals.add('-');
  });
  
  const sortedVals = Array.from(uniqueVals).sort();
  const activeVals = appState.dispatchSettings.filters[colKey] || [];
  const currentSort = appState.dispatchSettings.sort || {};

  const isActiveAsc = currentSort.key === colKey && currentSort.dir === 'asc';
  const isActiveDesc = currentSort.key === colKey && currentSort.dir === 'desc';

  const menuHtml = `
    <div class="filter-menu absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-slate-200 z-[70] flex flex-col text-right font-vazir" style="animation: dropIn 0.2s ease forwards; transform-origin: top right;">
      <div class="p-2 border-b border-slate-100 bg-slate-50 flex flex-col gap-1">
        <button onclick="applySort('${colKey}', 'asc')" class="flex items-center gap-2 px-2 py-1.5 hover:bg-slate-200 rounded text-xs transition-colors w-full ${isActiveAsc ? 'bg-indigo-100 font-bold text-indigo-700' : 'text-slate-600'}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 15l4-4 4 4M7 11v10M21 4v16M15 4h6M15 8h6"/></svg>
          مرتب‌سازی صعودی (A تا Z)
        </button>
        <button onclick="applySort('${colKey}', 'desc')" class="flex items-center gap-2 px-2 py-1.5 hover:bg-slate-200 rounded text-xs transition-colors w-full ${isActiveDesc ? 'bg-indigo-100 font-bold text-indigo-700' : 'text-slate-600'}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l4 4 4-4M7 13V3M21 4v16M15 4h6M15 8h6"/></svg>
          مرتب‌سازی نزولی (Z تا A)
        </button>
      </div>
      <div class="p-2 border-b border-slate-100">
        <input type="text" placeholder="جستجو در مقادیر..." onkeyup="searchFilterItems(this)" class="w-full px-2.5 py-1.5 text-xs border border-slate-200 rounded-md outline-none bg-slate-50">
      </div>
      <div class="max-h-48 overflow-y-auto p-2 space-y-1">
        ${sortedVals.map(val => `<label class="flex items-center gap-2 p-1.5 hover:bg-slate-50 rounded cursor-pointer filter-item"><input type="checkbox" value="${val}" class="filter-checkbox rounded text-indigo-600 focus:ring-0" ${activeVals.includes(val) ? 'checked' : ''}><span class="text-xs text-slate-700 truncate">${val}</span></label>`).join('')}
      </div>
      <div class="p-2 border-t border-slate-100 bg-slate-50 flex gap-2">
        <button onclick="applyFilter('${colKey}', this)" class="flex-1 bg-indigo-600 text-white py-1.5 rounded-md text-[10px] font-bold hover:bg-indigo-700">اعمال فیلتر</button>
        <button onclick="clearFilter('${colKey}')" class="flex-1 bg-white border border-slate-300 text-slate-600 py-1.5 rounded-md text-[10px] font-bold hover:bg-slate-100">حذف فیلتر</button>
      </div>
    </div>`;
  event.currentTarget.parentElement.insertAdjacentHTML('beforeend', menuHtml);
}

function applySort(colKey, dir) {
  appState.dispatchSettings.sort = { key: colKey, dir: dir };
  document.querySelectorAll('.filter-menu').forEach(el => el.remove());
  renderDispatchTable();
}

function searchFilterItems(inputEl) {
  const q = inputEl.value.toLowerCase();
  inputEl.closest('.filter-menu').querySelectorAll('.filter-item').forEach(item => { item.style.display = item.textContent.toLowerCase().includes(q) ? 'flex' : 'none'; });
}

function applyFilter(colKey, btnEl) {
  const vals = Array.from(btnEl.closest('.filter-menu').querySelectorAll('.filter-checkbox:checked')).map(cb => cb.value);
  if (vals.length > 0) appState.dispatchSettings.filters[colKey] = vals; else delete appState.dispatchSettings.filters[colKey];
  document.querySelectorAll('.filter-menu').forEach(el => el.remove());
  renderDispatchTable();
}

function clearFilter(colKey) { delete appState.dispatchSettings.filters[colKey]; document.querySelectorAll('.filter-menu').forEach(el => el.remove()); renderDispatchTable(); }
function toggleColMenu() { document.getElementById('col-visibility-menu')?.classList.toggle('hidden'); }
function toggleColumnVis(colKey) {
  const cols = appState.dispatchSettings.visibleCols;
  const i = cols.indexOf(colKey);
  if (i > -1) { if (cols.length > 2) cols.splice(i, 1); else showToast('warning', 'حداقل دو ستون باید نمایش داده شود.'); } else cols.push(colKey);
  renderDispatchTable();
}

function toggleTagDropdown() { document.getElementById('tag-dropdown-menu')?.classList.toggle('hidden'); }

// منطق جدید استخراج تگ‌ها بر اساس انبار فعال (فقط تگ‌های انبار جاری)
function renderTagDropdownList() {
  const container = document.getElementById('tag-checkbox-list');
  if(!container) return;
  
  let currentWhTags = new Set();
  
  // ۱. پیدا کردن تگ‌های رکوردهای انبار جاری
  appState.records.filter(r => r.project === appState.activeWarehouseId).forEach(r => {
    if (r.tag) r.tag.split('،').forEach(t => currentWhTags.add(t.trim()));
  });

  // ۲. پیدا کردن تگ‌هایی که اخیرا کاربر تو همین نشست (Session) ساخته ولی هنوز به رکوردی اختصاص نداده
  if (!appState.dispatchSettings.sessionTags) appState.dispatchSettings.sessionTags = {};
  if (!appState.dispatchSettings.sessionTags[appState.activeWarehouseId]) appState.dispatchSettings.sessionTags[appState.activeWarehouseId] = [];
  appState.dispatchSettings.sessionTags[appState.activeWarehouseId].forEach(t => currentWhTags.add(t));

  container.innerHTML = Array.from(currentWhTags).map((tag, idx) => `<label class="flex items-center gap-2 p-1.5 hover:bg-slate-100 rounded cursor-pointer"><input type="checkbox" value="${tag}" class="batch-tag-checkbox rounded text-indigo-600 focus:ring-0" onchange="updateTagLabel()"><span class="text-xs text-slate-700 font-medium">${tag}</span></label>`).join('');
}

function updateTagLabel() {
  const checked = document.querySelectorAll('.batch-tag-checkbox:checked');
  const label = document.getElementById('tag-dropdown-label');
  if(checked.length === 0){ label.textContent = 'انتخاب تگ‌های رهگیری...'; label.classList.remove('text-indigo-700','font-bold'); }
  else { label.textContent = Array.from(checked).map(cb => cb.value).join('، '); label.classList.add('text-indigo-700','font-bold'); }
}

function addNewTag() {
  const val = document.getElementById('new-tag-input').value.trim();
  if (val) { 
    if (!appState.dispatchSettings.sessionTags) appState.dispatchSettings.sessionTags = {};
    if (!appState.dispatchSettings.sessionTags[appState.activeWarehouseId]) appState.dispatchSettings.sessionTags[appState.activeWarehouseId] = [];
    
    if(!appState.dispatchSettings.sessionTags[appState.activeWarehouseId].includes(val)) {
        appState.dispatchSettings.sessionTags[appState.activeWarehouseId].push(val);
        renderDispatchTable(); 
        showToast('success', 'تگ جدید برای این انبار ایجاد شد'); 
    }
    document.getElementById('new-tag-input').value = '';
  }
}

function toggleSelectAllRecords(source) { document.querySelectorAll('.record-checkbox').forEach(cb => cb.checked = source.checked); }

function executeBatchDispatch() {
  const cbs = document.querySelectorAll('.record-checkbox:checked');
  if (cbs.length === 0) return showToast('warning', 'حداقل یک رکورد را انتخاب کنید.');
  const tags = Array.from(document.querySelectorAll('.batch-tag-checkbox:checked')).map(cb => cb.value).join('، ');
  const worker = document.getElementById('batch-worker-select').value;
  if (!tags && !worker) return showToast('warning', 'لطفاً تگ یا تیم شمارشگر را انتخاب کنید.');
  
  cbs.forEach(cb => {
    const rec = appState.records.find(r => r.id === cb.value);
    if (rec) { if (tags) rec.tag = tags; if (worker) { rec.assignee = worker; rec.status = 'در حال شمارش'; } }
  });
  document.getElementById('tag-dropdown-menu').classList.add('hidden');
  updateTagLabel();
  showToast('success', `${cbs.length} رکورد با موفقیت ارجاع/برچسب‌گذاری شد.`);
  renderDispatchTable();
}

function executeBatchLabelPrint() { showModal('چاپ گروهی لیبل', 'لیبل رکوردهای انتخاب شده با موفقیت به صف چاپگر حرارتی ارسال شد.', 'success'); }

