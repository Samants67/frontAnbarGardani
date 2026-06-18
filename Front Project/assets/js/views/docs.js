// =========================================================================
// ====== VIEW: IMPORT RECORDS (بارگذاری و تزریق رکوردها) ======
// =========================================================================
function getDocs() {
  return `
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
    <div class="lg:col-span-2 space-y-5">
      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
        <h3 class="font-black text-slate-800 text-base mb-6">آپلود و تزریق رکوردهای انبار</h3>
        
        <div id="drag-zone" class="border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center cursor-pointer hover:border-indigo-400 hover:bg-indigo-50/50 transition-all group" onclick="showToast('info','در حال باز کردن پنجره انتخاب فایل...')">
          <div class="flex flex-col items-center gap-4">
            <div class="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 group-hover:scale-110 group-hover:text-indigo-600 transition-all">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 12 15 15"/></svg>
            </div>
            <div>
              <p class="text-sm font-bold text-slate-700">فایل اکسل یا Access را اینجا رها کنید</p>
              <p class="text-[11px] text-slate-400 mt-1.5">یا روی این ناحیه کلیک کنید · فرمت‌های مجاز: xlsx, csv, accdb.</p>
            </div>
            <span class="text-xs bg-indigo-50 text-indigo-600 border border-indigo-200 px-5 py-1.5 rounded-full font-bold shadow-sm">انتخاب فایل</span>
          </div>
        </div>

        <div class="mt-8">
          <p class="text-xs font-bold text-slate-700 mb-4">رفتار در صورت تداخل رکوردها (Conflict Control)</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label class="flex items-center gap-3 bg-slate-50 border border-slate-200 p-3.5 rounded-xl cursor-pointer hover:border-indigo-300 transition-colors">
              <input type="radio" name="conflict" value="ignore" checked class="w-4 h-4 text-indigo-600 focus:ring-indigo-500 cursor-pointer">
              <span class="text-xs font-semibold text-slate-700">نادیده گرفتن رکوردهای تکراری</span>
            </label>
            <label class="flex items-center gap-3 bg-slate-50 border border-slate-200 p-3.5 rounded-xl cursor-pointer hover:border-indigo-300 transition-colors">
              <input type="radio" name="conflict" value="replace" class="w-4 h-4 text-indigo-600 focus:ring-indigo-500 cursor-pointer">
              <span class="text-xs font-semibold text-slate-700">جایگزینی مقادیر قدیمی با جدید</span>
            </label>
            <label class="flex items-center gap-3 bg-slate-50 border border-slate-200 p-3.5 rounded-xl cursor-pointer hover:border-indigo-300 transition-colors">
              <input type="radio" name="conflict" value="ask" class="w-4 h-4 text-indigo-600 focus:ring-indigo-500 cursor-pointer">
              <span class="text-xs font-semibold text-slate-700">سوال از کاربر برای هر مورد</span>
            </label>
            <label class="flex items-center gap-3 bg-slate-50 border border-slate-200 p-3.5 rounded-xl cursor-pointer hover:border-indigo-300 transition-colors">
              <input type="radio" name="conflict" value="log" class="w-4 h-4 text-indigo-600 focus:ring-indigo-500 cursor-pointer">
              <span class="text-xs font-semibold text-slate-700">ثبت تداخل در لاگ و ادامه</span>
            </label>
          </div>
        </div>

        <button onclick="showModal('فرآیند تزریق کامل شد','رکوردهای جدید با موفقیت به دیتابیس تزریق شدند. می‌توانید جزئیات را در پنل لاگ مشاهده کنید.','success')" class="w-full mt-6 py-4 rounded-xl text-sm font-bold text-white transition-all shadow-lg flex items-center justify-center gap-2 active:scale-[0.98]" style="background:linear-gradient(135deg,#4f46e5,#7c3aed)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg>
          شروع فرآیند پردازش و تزریق به دیتابیس
        </button>
      </div>

      <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
        <h4 class="font-bold text-slate-800 text-sm mb-5">فیلدهای قابل شناسایی از فایل اکسل</h4>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
          ${['کد سیستم (ID)','کد کالا (MESC)','شماره فنی (Part No)','شرح کالا (Description)','دسته‌بندی (Category)','موقعیت فیزیکی (Location)','تعداد اولیه (Qty)','واحد (Unit)','وضعیت (Condition)'].map(f=>`
            <div class="flex items-center gap-2 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2.5 text-[11px] font-semibold text-slate-600">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              ${f}
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div class="lg:col-span-1">
      <div class="bg-slate-900 rounded-3xl p-6 shadow-xl flex flex-col h-full border border-slate-800 min-h-[450px]">
        <div class="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/80">
          <h4 class="font-black text-white text-sm">لاگ فرآیند آخرین تزریق</h4>
          <button onclick="showToast('success','لاگ فرآیند تزریق با فرمت Excel دانلود شد')" class="text-[11px] font-bold text-slate-400 hover:text-white transition-colors flex items-center gap-1.5">
            دانلود لاگ
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          </button>
        </div>
        
        <div class="flex-1 space-y-3 font-mono text-[11px] leading-relaxed overflow-y-auto pr-2 text-slate-300" style="scrollbar-width: thin; scrollbar-color: #334155 transparent;">
          <p class="text-slate-500">>> شروع فرآیند تزریق دیتابیس...</p>
          <p class="text-slate-400">>> فایل: <span class="text-slate-300">Shiraz_Records_Oct.xlsx</span></p>
          <p class="text-emerald-400">[OK] رکورد REC-1001: اطلاعات با موفقیت تزریق شد.</p>
          <p class="text-emerald-400">[OK] رکورد REC-1002: اطلاعات با موفقیت تزریق شد.</p>
          <p class="text-amber-400">[WARN] رکورد REC-4005: از قبل داده داشت، طبق قانون نادیده گرفته شد.</p>
          <p class="text-emerald-400">[OK] رکورد REC-2010: اطلاعات با موفقیت تزریق شد.</p>
          <p class="text-rose-400">[ERR] رکورد خط 15: فرمت کد MESC تطابق ندارد - رکورد رد شد.</p>
          <p class="text-emerald-400">[OK] اطلاعات کامل ثبت شد.</p>
          <p class="text-slate-500">>> فرآیند پایان یافت.</p>
        </div>
        
        <div class="mt-6 pt-5 border-t border-slate-800 grid grid-cols-3 gap-3 text-center shrink-0">
          <div class="bg-slate-800/40 rounded-xl p-2.5">
            <p class="text-base font-black text-rose-500">1</p>
            <p class="text-[10px] font-bold text-slate-400 mt-1">خطا</p>
          </div>
          <div class="bg-slate-800/40 rounded-xl p-2.5">
            <p class="text-base font-black text-amber-500">1</p>
            <p class="text-[10px] font-bold text-slate-400 mt-1">تداخل</p>
          </div>
          <div class="bg-slate-800/40 rounded-xl p-2.5">
            <p class="text-base font-black text-emerald-500">4</p>
            <p class="text-[10px] font-bold text-slate-400 mt-1">موفق</p>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}
