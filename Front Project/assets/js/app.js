// ====== CORE APP LOGIC ======
// assets/js/app.js در فایل NAV_ITEMS جایگزین کردن ساختار کامل 

const NAV_ITEMS = {
  // ۱. مدیریت کل سیستم
  admin: [
    {id:'dashboard', label:'داشبورد کلی', icon:'grid'},
    {id:'docs', label:'بارگذاری و تزریق رکوردها', icon:'folder'},
    {id:'projects', label:'انبارها', icon:'archive'},
    {id:'dispatch', label:'تخصیص و برچسب‌گذاری', icon:'clipboard'},
    {id:'users', label:'کاربران و گروه‌ها', icon:'users'},
    {id:'tasks', label:'وظایف و ...تعلیق', icon:'file-text', isPending: true},
    {id:'labels', label:'لیبل‌زن و چاپ QR', icon:'tag'},
    {id:'settings', label:'تنظیمات سیستم', icon:'settings'}
  ],

  // ۲. مدیر پروژه
  management: [
    {id:'dashboard', label:'داشبورد کلی', icon:'grid'},
    {id:'docs', label:'بارگذاری و تزریق رکوردها', icon:'folder'},
    {id:'projects', label:'مدیریت پروژه‌ها', icon:'archive'},
    {id:'dispatch', label:'تخصیص رکوردها', icon:'clipboard'},
    {id:'tasks', label:'صدور وظایف', icon:'file-text'},
    {id:'users', label:'تیم‌ها و گروه‌ها', icon:'users'}
  ],

  // ۳. واحد اجرایی (مثل ghasemi_exec و احمدی)
  execution: [
    {id:'dashboard', label:'وضعیت پروژه', icon:'grid'},
    {id:'field', label:'وظایف میدانی', icon:'clipboard'},
    {id:'labels', label:'اسکن و لیبل‌زن', icon:'tag'}
  ],

  // ۴. واحد مدارک (مثل rezaei_docs)
  documents: [
    {id:'dashboard', label:'خلاصه وضعیت اسناد', icon:'grid'},
    {id:'docs', label:'ورود مدارک و مغایرت‌ها', icon:'folder'},
    {id:'tasks', label:'وضعیت بررسی اسناد', icon:'file-text'}
  ],

  // ۵. واحد تغذیه (مثل karimi_feed)
  feeding: [
    {id:'dashboard', label:'داشبورد تغذیه دیتابیس', icon:'grid'},
    {id:'docs', label:'بارگذاری و تزریق رکوردها', icon:'folder'}
  ]
};

const ICONS = {
  grid:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  archive:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>`,
  users:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  'file-text':`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
  tag:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  folder:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
  'upload-cloud':`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>`,
  settings:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  clipboard:`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>`,
};

function openSidebar() { document.getElementById('sidebar').classList.remove('translate-x-full'); document.getElementById('sidebar-overlay').classList.remove('hidden'); }
function closeSidebar() { document.getElementById('sidebar').classList.add('translate-x-full'); document.getElementById('sidebar-overlay').classList.add('hidden'); }

// assets/js/app.js جایگزین کردن تابع رندر در فایل

// --- ۱. بررسی هوشمند دسترسی کاربر با شاه‌کلید ادمین ---
function hasPerm(permissionId) {
  const user = appState.currentUser;
  if (!user) return false;

  // شاه‌کلید سیستم
  if (user.username === 'saman_admin' || user.roleId === 'R1' || user.roleId === 'admin') {
    return true; 
  }
  
  const role = appState.roles.find(r => r.id === user.roleId);
  if (!role || !role.permissions) return false;
  
  return role.permissions.includes(permissionId);
}

// --- ۲. لیست مرجع تمام ماژول‌های سیستم ---
const SYSTEM_MODULES = [
  { id: 'dashboard', label: 'داشبورد اصلی', icon: 'grid', perm: null },
  { id: 'field', label: 'میز کار شمارش (موبایل)', icon: 'tag', perm: 'can_scan_qr' }, // از آیکون tag استفاده شد
  { id: 'dispatch', label: 'تخصیص و لیبلینگ', icon: 'clipboard', perm: 'can_print_labels' },
  { id: 'docs', label: 'اسناد گمرکی و مالی', icon: 'folder', perm: 'can_edit_financials' },
  { id: 'projects', label: 'مدیریت انبارها', icon: 'archive', perm: 'can_manage_warehouses' },
  { id: 'users', label: 'پرسنل و نقش‌ها', icon: 'users', perm: 'can_manage_users' }
];

// --- ۳. رندر داینامیک و هوشمند منوی کناری ---
function renderSidebar() {
  const sidebar = document.getElementById('sidebar-menu');
  if(!sidebar) return; // اگر المنتی نبود خطا ندهد
  
  let menuHTML = '';
  SYSTEM_MODULES.forEach(mod => {
    if (!mod.perm || hasPerm(mod.perm)) {
      menuHTML += `
        <li>
           <button id="nav-${mod.id}" onclick="switchTab('${mod.id}')" class="sidebar-link w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition-all text-xs font-semibold">
              <span class="w-5 flex justify-center opacity-80">${ICONS[mod.icon]}</span>
              <span>${mod.label}</span>
           </button>
        </li>
      `;
    }
  });
  
  sidebar.innerHTML = menuHTML;
  // فعال کردن تب فعلی
  const activeBtn = document.getElementById('nav-' + appState.tab);
  if(activeBtn) activeBtn.classList.add('active');
}

// اضافه کردن فراخوانی رندر سایدبار به زمان لود
window.addEventListener('DOMContentLoaded', () => {
    initWarehouseSwitchers();
    renderSidebar(); // اضافه شدن این خط
});

function switchTab(tabId) {
  appState.tab = tabId;
  closeSidebar();
  document.querySelectorAll('.sidebar-link').forEach(b => b.classList.remove('active'));
  const btn = document.getElementById('nav-'+tabId);
  if(btn) btn.classList.add('active');
  
  const titles = {dashboard:'داشبورد مانیتورینگ',projects:'مدیریت انبارها',dispatch:'تخصیص و مدیریت رکوردها',users:'کاربران و ساختار',tasks:'وظایف و اسناد',labels:'لیبل‌زن هوشمند',docs:'مدارک گمرکی',feeding:'تغذیه سامانه MT',settings:'تنظیمات',field:'میز کار میدانی'};
  document.getElementById('current-view-title').textContent = titles[tabId]||tabId;
  
  const cc = document.getElementById('content-container');
  cc.classList.remove('fade-in'); void cc.offsetWidth; cc.classList.add('fade-in');
  
  const views = {dashboard:getDashboard,projects:getProjects,dispatch:getDispatch,users:getUsers,tasks:getTasks,labels:getLabels,docs:getDocs,feeding:getFeeding,settings:getSettings,field:getField};
  cc.innerHTML = (views[tabId]||(() => '<div class="text-center text-slate-400 py-16">در دست ساخت</div>'))();
  
  initViewScripts(tabId);
}

function initViewScripts(tabId) {
  if(tabId==='dashboard') animateProgress();
  if(tabId==='docs') initDragDrop();
  if(tabId==='dispatch') renderDispatchTable();
}

function animateProgress() {
  setTimeout(()=>{ document.querySelectorAll('.progress-bar').forEach(b => { if(b.dataset.width) b.style.width = b.dataset.width+'%'; }); }, 100);
}

// ------ WAREHOUSE SWITCHER LOGIC ------
function handleWarehouseSwitch(warehouseId) {
  appState.activeWarehouseId = warehouseId;
  showToast('success', `تغییر به انبار: ${appState.projects.find(p=>p.id === warehouseId).name}`);
  const pcSw = document.getElementById('header-warehouse-switcher');
  const mobSw = document.getElementById('header-warehouse-switcher-mobile');
  if (pcSw) pcSw.value = warehouseId;
  if (mobSw) mobSw.value = warehouseId;
  switchTab(appState.tab);
}

function initWarehouseSwitchers() {
  const optionsHtml = appState.projects.map(p => `<option value="${p.id}" ${p.id === appState.activeWarehouseId ? 'selected' : ''}>${p.name}</option>`).join('');
  const pcSw = document.getElementById('header-warehouse-switcher');
  const mobSw = document.getElementById('header-warehouse-switcher-mobile');
  if(pcSw) pcSw.innerHTML = optionsHtml;
  if(mobSw) mobSw.innerHTML = optionsHtml;
}

// ------ TOAST & MODAL ------
function showToast(type, msg) {
  const colors = {success:'bg-emerald-600',error:'bg-rose-600',warning:'bg-amber-500',info:'bg-indigo-600'};
  const icons = {success:'✓',error:'✕',warning:'!',info:'i'};
  const tc = document.getElementById('toast-container');
  const el = document.createElement('div');
  el.className = `toast pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl text-white text-xs font-semibold max-w-xs ${colors[type]||'bg-slate-700'}`;
  el.innerHTML = `<span class="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center font-bold text-[10px] shrink-0">${icons[type]}</span><span>${msg}</span>`;
  tc.appendChild(el);
  setTimeout(()=>el.remove(), 4100);
}

function showModal(title, body, type='info', actions='', widthClass='max-w-md') {
  const modalBox = document.getElementById('modal-box');
  modalBox.className = `bg-white rounded-2xl shadow-2xl border border-slate-200 w-full p-6 modal-enter ${widthClass}`;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = body; 
  document.getElementById('modal-actions').innerHTML = actions || '<button onclick="closeModal()" class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors">بستن</button>';
  document.getElementById('custom-modal').classList.remove('hidden');
}

function closeModal() { document.getElementById('custom-modal').classList.add('hidden'); }
function statusBadge(s) {
  const m = {جاری:'bg-emerald-50 text-emerald-700 border border-emerald-200','تنظیم شده':'bg-amber-50 text-amber-700 border border-amber-200','حذف شده':'bg-rose-50 text-rose-700 border border-rose-200',پیش‌نویس:'bg-blue-50 text-blue-700 border border-blue-200','در حال شمارش':'bg-indigo-50 text-indigo-700 border border-indigo-200','تکمیل شده':'bg-emerald-50 text-emerald-700 border border-emerald-200','در انتظار مدارک':'bg-amber-50 text-amber-700 border border-amber-200'};
  return `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${m[s]||'bg-slate-100 text-slate-600'}">${s}</span>`;
}

// ------ GLOBAL EVENTS ------
document.addEventListener('keydown', e => { if(e.key==='Escape') closeModal(); });
document.getElementById('custom-modal').addEventListener('click', e => { if(e.target===document.getElementById('custom-modal')) closeModal(); });
document.addEventListener('click', (e) => {
  if (!e.target.closest('.filter-dropdown-container')) document.querySelectorAll('.filter-menu').forEach(menu => menu.remove());
  if (!e.target.closest('.col-visibility-container')) { const colMenu = document.getElementById('col-visibility-menu'); if (colMenu) colMenu.classList.add('hidden'); }
  if (!e.target.closest('.tag-dropdown-container')) { const tagMenu = document.getElementById('tag-dropdown-menu'); if (tagMenu) tagMenu.classList.add('hidden'); }
});

// اجرای منوها بعد از لود شدن
window.addEventListener('DOMContentLoaded', initWarehouseSwitchers);