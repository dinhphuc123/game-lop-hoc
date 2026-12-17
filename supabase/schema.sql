-- ============================================================================
-- Supabase Schema — Kho Đề Toán THPT (GV. Phúc · PTDTNT THPT Bình Thuận)
-- Chạy file này 1 lần trong Supabase Dashboard -> SQL Editor -> Run
-- ============================================================================

create table if not exists public.exams (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  grade text not null default 'chung' check (grade in ('10', '11', '12', 'chung')),
  questions jsonb not null default '[]'::jsonb,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.exams enable row level security;

-- Học sinh & máy chiếu đọc đề công khai không cần đăng nhập
drop policy if exists "Public read exams" on public.exams;
create policy "Public read exams"
  on public.exams for select
  using (true);

-- Chỉ Giáo viên đã đăng nhập Supabase Auth mới được thêm / sửa / xóa đề
drop policy if exists "Authenticated insert exams" on public.exams;
create policy "Authenticated insert exams"
  on public.exams for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated update exams" on public.exams;
create policy "Authenticated update exams"
  on public.exams for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated delete exams" on public.exams;
create policy "Authenticated delete exams"
  on public.exams for delete
  to authenticated
  using (true);
