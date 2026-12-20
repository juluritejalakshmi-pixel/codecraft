-- CodeCraft Supabase Schema (PostgreSQL + RLS)
create extension if not exists "pgcrypto";

-- 1. Profiles table linked to auth.users
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null,
  xp integer not null default 0,
  level integer not null default 1,
  current_streak integer not null default 1,
  longest_streak integer not null default 1,
  last_active_date date default current_date,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Automatically create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1))
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. User progress (completed lessons)
create table if not exists public.user_progress (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  lesson_id text not null,
  course_slug text not null,
  submitted_code text,
  quiz_passed boolean not null default false,
  xp_earned integer not null default 0,
  completed_at timestamptz not null default now(),
  unique(user_id, lesson_id)
);

alter table public.user_progress enable row level security;

create policy "Users manage own progress"
  on public.user_progress for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 3. Completed challenges
create table if not exists public.user_challenges (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  challenge_id text not null,
  submitted_code text,
  xp_earned integer not null default 0,
  completed_at timestamptz not null default now(),
  unique(user_id, challenge_id)
);

alter table public.user_challenges enable row level security;

create policy "Users manage own challenges"
  on public.user_challenges for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 4. Unlocked achievements
create table if not exists public.user_achievements (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  achievement_id text not null,
  unlocked_at timestamptz not null default now(),
  unique(user_id, achievement_id)
);

alter table public.user_achievements enable row level security;

create policy "Users manage own achievements"
  on public.user_achievements for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

