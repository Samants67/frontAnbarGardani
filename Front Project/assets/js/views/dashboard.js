// ====================================
// ====== VIEW: DASHBOARD ======
// ====================================
function getDashboard() {
  const activeWh = appState.projects.find(p => p.id === appState.activeWarehouseId) || appState.projects[0];
  return `
  <div class="space-y-5">
    <div class="bg-white border-l-4 p-4 rounded-xl flex items-center justify-between shadow-sm" style="border-color: ${activeWh.color}">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg flex items-center justify-center text-white font-black text-sm" style="background: ${activeWh.color}">${activeWh.id.slice(-2)}</div>
        <div>
          <h2 class="text-xs font-bold text-slate-800">محیط کاری فعال: ${activeWh.name}</h2>
          <p class="text-[10px] text-slate-500 mt-0.5">لوکیشن فیزیکی: ${activeWh.location} | پیشرفت انبار: ${activeWh.percent}٪</p>
        </div>
      </div>
      <span class="text-[10px] font-bold px-2 py-1 rounded-full text-white bg-slate-800">انبار فعال</span>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      ${[
        {label:'کل رکوردهای انبارها',val:'۲۰۰,۰۰۰',sub:'از ۱۴ انبار مستقل',color:'indigo',icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>'},
        {label:'اقلام شمارش شده',val:'۷۶,۲۵۰',sub:'۳۸.۱٪ کل پروژه',color:'emerald',icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>'},
        {label:'اسناد تکمیل شده',val:'۴۵,۱۰۰',sub:'تایید سوپروایزر',color:'blue',icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/></svg>'},
        {label:'تغذیه MT26/49',val:'۲۲,۰۰۰',sub:'سامانه جامع نفت',color:'amber',icon:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>'},
      ].map(k=>`
        <div onclick="refreshKPI(this)" class="bg-white p-4 md:p-5 rounded-2xl border border-slate-200 shadow-sm card-hover cursor-pointer transition-all active:scale-[0.98]">
          <div class="flex items-start justify-between">
            <div class="flex-1 min-w-0">
              <p class="text-[10px] font-semibold text-slate-400 uppercase tracking-wide leading-tight">${k.label}</p>
              <h3 class="kpi-val w-max text-xl md:text-2xl font-black mt-1 text-${k.color}-600">${k.val}</h3>
              <span class="kpi-sub w-max text-[10px] font-medium text-${k.color}-500 bg-${k.color}-50 px-1.5 py-0.5 rounded mt-1 inline-block">${k.sub}</span>
            </div>
            <div class="w-10 h-10 rounded-xl bg-${k.color}-50 text-${k.color}-600 flex items-center justify-center shrink-0 mr-2">${k.icon}</div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-5">
      <div onclick="refreshProgress(this)" class="lg:col-span-2 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm cursor-pointer transition-all active:scale-[0.98]">
        <div class="flex items-center justify-between mb-5">
          <h4 class="font-bold text-slate-800 text-sm">وضعیت پیشرفت فیزیکی انبارها</h4>
          <span class="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full font-semibold border border-emerald-200">بروزرسانی خودکار</span>
        </div>
        <div class="space-y-4">
          ${appState.projects.slice(0,3).map(p=>`
            <div>
              <div class="flex justify-between text-xs mb-1.5">
                <span class="font-bold text-slate-700">${p.name} <span class="text-slate-400 font-normal">(${p.location})</span></span>
                <span class="progress-val font-bold" style="color:${p.color}">${p.percent}٪</span>
              </div>
              <div class="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div class="progress-bar h-full rounded-full" data-width="${p.percent}" style="width:0%;background:${p.color};transition:width 1.2s cubic-bezier(.4,0,.2,1)"></div>
              </div>
              <div class="flex justify-between text-[10px] text-slate-400 mt-1">
                <span class="progress-val">${p.done.toLocaleString()} رکورد شمارش شده</span>
                <span class="progress-val">${p.records.toLocaleString()} کل</span>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="bg-slate-900 p-5 rounded-2xl shadow-xl text-white">
        <h4 class="font-bold text-sm mb-1">راهنمای تسلسل داده‌ها</h4>
        <p class="text-[10px] text-slate-400 mb-4 leading-relaxed">در این فاز پس از بازرسی میدانی، داده‌ها تایید سوپروایزر را طی می‌کنند.</p>
        <div class="space-y-2.5">
          ${[
            {n:'۱',t:'ورود داده توسط تیم اجرایی',done:true},
            {n:'۲',t:'استخراج مدارک گمرکی و مالی',done:true},
            {n:'۳',t:'تایید سوپروایزر و بخش و مدیر',done:false},
            {n:'۴',t:'تزریق مستقیم به دیتابیس',done:false},
          ].map(s=>`
            <div class="flex items-center gap-3">
              <div class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${s.done?'bg-indigo-500 text-white':'bg-slate-700 text-slate-400'}">${s.n}</div>
              <span class="text-xs ${s.done?'text-white':'text-slate-500'}">${s.t}</span>
              ${s.done?'<svg class="w-3 h-3 text-emerald-400 mr-auto shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>':''}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  </div>`;
}

function refreshKPI(card) {
  if (card.classList.contains('pointer-events-none')) return;
  card.classList.add('pointer-events-none');
  const valEl = card.querySelector('.kpi-val');
  const subEl = card.querySelector('.kpi-sub');
  if(valEl) valEl.classList.add('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded');
  if(subEl) subEl.classList.add('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded');
  setTimeout(() => {
    if(valEl) valEl.classList.remove('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded');
    if(subEl) subEl.classList.remove('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded');
    card.classList.remove('pointer-events-none');
  }, 1000);
}

function refreshProgress(card) {
  if (card.classList.contains('pointer-events-none')) return;
  card.classList.add('pointer-events-none');
  const values = card.querySelectorAll('.progress-val');
  const bars = card.querySelectorAll('.progress-bar');
  values.forEach(el => el.classList.add('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded'));
  bars.forEach(bar => {
    bar.setAttribute('data-original-width', bar.style.width); 
    bar.style.width = '0%';
  });
  setTimeout(() => {
    values.forEach(el => el.classList.remove('text-transparent', 'bg-slate-200', 'animate-pulse', 'rounded'));
    bars.forEach(bar => { bar.style.width = bar.getAttribute('data-original-width'); });
    card.classList.remove('pointer-events-none');
  }, 1000);
}

