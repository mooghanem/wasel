import { getCurrentSupervisor, logout } from './auth.js';

const roleLabels = {
  unit_supervisor: 'مشرف الوحدة المحلية',
  governorate_supervisor: 'مشرف المحافظة',
  ministry_inspector: 'مفتش الوزارة',
  system_admin: 'مدير النظام'
};

const session = await getCurrentSupervisor();

if (session) {
  document.querySelectorAll('[data-user-name]').forEach((el) => {
    el.textContent = session.profile.full_name;
  });
  document.querySelectorAll('[data-user-role]').forEach((el) => {
    el.textContent = roleLabels[session.profile.role] || 'مستخدم إداري';
  });
  document.querySelector('#logoutBtn')?.addEventListener('click', logout);
}
