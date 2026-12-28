import { supabase } from './supabase.js';
import { getCurrentSupervisor, logout } from './auth.js';

const session = await getCurrentSupervisor();
if (session) {
  document.querySelector('#logoutBtn')?.addEventListener('click', logout);
  const tbody = document.querySelector('#reportsBody');
  const statusFilter = document.querySelector('#statusFilter');
  const searchInput = document.querySelector('#searchInput');
  const message = document.querySelector('#reportsMessage');

  async function loadReports() {
    if (!supabase) return;
    message.textContent = 'جارٍ تحميل البلاغات...';

    let query = supabase
      .from('reports')
      .select('id, reference_code, category, description, status, priority, governorate, local_unit, created_at')
      .order('created_at', { ascending: false })
      .limit(100);

    if (statusFilter.value) query = query.eq('status', statusFilter.value);

    const { data, error } = await query;
    if (error) {
      message.textContent = 'تعذر تحميل البيانات. تحقق من صلاحيات قاعدة البيانات.';
      return;
    }

    const term = searchInput.value.trim().toLowerCase();
    const rows = (data || []).filter((report) =>
      !term ||
      [report.reference_code, report.category, report.description, report.governorate]
        .some((value) => (value || '').toLowerCase().includes(term))
    );

    tbody.replaceChildren();
    for (const report of rows) {
      const tr = document.createElement('tr');
      const values = [
        report.reference_code,
        report.category,
        report.governorate || 'غير محدد',
        report.priority === 'urgent' ? 'عاجل' : 'عادي',
        report.status,
        new Date(report.created_at).toLocaleDateString('ar-EG')
      ];
      for (const value of values) {
        const td = document.createElement('td');
        td.textContent = value;
        tr.append(td);
      }
      tbody.append(tr);
    }
    message.textContent = `${rows.length} بلاغ معروض.`;
  }

  statusFilter.addEventListener('change', loadReports);
  searchInput.addEventListener('input', loadReports);
  await loadReports();
}
