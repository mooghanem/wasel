import { supabase } from './supabase.js';

export const ALLOWED_ROLES = [
  'unit_supervisor',
  'governorate_supervisor',
  'ministry_inspector',
  'system_admin'
];

export async function getCurrentSupervisor() {
  if (!supabase) {
    window.location.replace('/pages/login.html?setup=required');
    return null;
  }

  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user) {
    window.location.replace('/pages/login.html');
    return null;
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('full_name, role, is_active, governorate, local_unit')
    .eq('id', user.id)
    .maybeSingle();

  if (
    profileError ||
    !profile ||
    profile.is_active !== true ||
    !ALLOWED_ROLES.includes(profile.role)
  ) {
    await supabase.auth.signOut();
    window.location.replace('/pages/login.html?unauthorized=1');
    return null;
  }

  return { user, profile };
}

export async function logout() {
  if (supabase) await supabase.auth.signOut();
  window.location.replace('/pages/login.html');
}
