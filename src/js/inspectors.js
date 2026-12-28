import { getCurrentSupervisor, logout } from './auth.js';
const session = await getCurrentSupervisor();
if (session) {
  document.querySelector('#logoutBtn')?.addEventListener('click', logout);
  document.querySelector('#roleNotice').textContent =
    `تم تسجيل الدخول بصلاحية: ${session.profile.role}`;
}
