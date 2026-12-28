import { supabase } from './supabase.js';
import { getCurrentSupervisor, logout } from './auth.js';

const session = await getCurrentSupervisor();
if (session) {
  document.querySelector('#logoutBtn')?.addEventListener('click', logout);
  const target = document.querySelector('#analyticsSummary');

  if (!supabase) {
    target.textContent = 'إعداد قاعدة البيانات مطلوب.';
  } else {
    const { data, error } = await supabase
      .from('reports')
      .select('status')
      .limit(1000);

    if (error) {
      target.textContent = 'تعذر تحميل المؤشرات. راجع صلاحيات قاعدة البيانات.';
    } else {
      const reports = data || [];
      const resolved = reports.filter((r) => r.status === 'resolved').length;
      target.textContent = `إجمالي السجلات المتاحة: ${reports.length}. البلاغات المسجلة كمحلولة: ${resolved}.`;
    }
  }
}
