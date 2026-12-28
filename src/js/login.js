import { supabase } from './supabase.js';

const form = document.querySelector('#loginForm');
const email = document.querySelector('#email');
const password = document.querySelector('#password');
const message = document.querySelector('#message');
const submit = document.querySelector('#loginBtn');

function showMessage(text, type = 'error') {
  message.textContent = text;
  message.className = `notice ${type}`;
  message.hidden = false;
}

document.querySelector('#togglePassword')?.addEventListener('click', (event) => {
  const isHidden = password.type === 'password';
  password.type = isHidden ? 'text' : 'password';
  event.currentTarget.textContent = isHidden ? 'إخفاء' : 'إظهار';
});

const params = new URLSearchParams(window.location.search);
if (params.has('unauthorized')) {
  showMessage('هذا الحساب غير مصرح له بدخول بوابة المشرفين.');
} else if (params.has('setup')) {
  showMessage('يلزم إعداد اتصال قاعدة البيانات أولاً.');
}

form?.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (!supabase) {
    showMessage('لم يتم إعداد Supabase. راجع ملف .env.');
    return;
  }

  submit.disabled = true;
  submit.textContent = 'جارٍ التحقق...';
  message.hidden = true;

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.value.trim(),
      password: password.value
    });
    if (error) throw error;

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role, is_active')
      .eq('id', data.user.id)
      .maybeSingle();

    const allowed = [
      'unit_supervisor',
      'governorate_supervisor',
      'ministry_inspector',
      'system_admin'
    ];

    if (
      profileError ||
      !profile ||
      profile.is_active !== true ||
      !allowed.includes(profile.role)
    ) {
      await supabase.auth.signOut();
      throw new Error('الحساب غير مفعل أو لا يملك صلاحية إدارية.');
    }

    window.location.replace('/pages/dashboard.html');
  } catch (error) {
    showMessage(error.message || 'تعذر تسجيل الدخول. تحقق من بياناتك.');
  } finally {
    submit.disabled = false;
    submit.textContent = 'تسجيل الدخول';
  }
});

document.querySelector('#forgotPassword')?.addEventListener('click', async (event) => {
  event.preventDefault();
  if (!supabase) return showMessage('لم يتم إعداد Supabase.');
  if (!email.value.trim()) return showMessage('أدخل بريدك الإلكتروني أولاً.');

  const redirectTo = `${window.location.origin}/pages/login.html`;
  const { error } = await supabase.auth.resetPasswordForEmail(
    email.value.trim(),
    { redirectTo }
  );

  if (error) showMessage('تعذر إرسال رابط استعادة كلمة المرور.');
  else showMessage('إذا كان البريد مسجلاً، فسيصلك رابط استعادة كلمة المرور.', 'success');
});
