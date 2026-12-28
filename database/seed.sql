-- Optional synthetic demo data.
-- Run only after creating at least one authorized staff account.
-- Replace the profile UUID with a real Auth user UUID from your own test project.
-- No citizen identity details are included.

insert into public.reports
(reference_code, category, description, governorate, local_unit, status, priority)
values
('WAS-DEMO-001', 'الطرق والرصف', 'مثال تجريبي: حفرة تحتاج إلى معاينة.', 'كفر الشيخ', 'الحامول', 'under_review', 'urgent'),
('WAS-DEMO-002', 'الإنارة العامة', 'مثال تجريبي: إنارة شارع لا تعمل.', 'كفر الشيخ', 'الحامول', 'submitted', 'normal'),
('WAS-DEMO-003', 'الصرف ومياه الأمطار', 'مثال تجريبي: تجمع مياه بعد هطول الأمطار.', 'كفر الشيخ', 'الحامول', 'inspection_assigned', 'urgent')
on conflict (reference_code) do nothing;
