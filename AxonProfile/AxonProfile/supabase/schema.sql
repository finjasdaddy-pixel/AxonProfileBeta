-- AxonProfile starter schema.
-- Run this file in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-zA-Z0-9_]{3,24}$'),
  display_name text not null default '',
  bio text not null default '' check (char_length(bio) <= 300),
  avatar_url text,
  banner_url text,
  theme text not null default 'midnight',
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.badges (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  description text not null default '',
  icon text not null default 'sparkles',
  created_at timestamptz not null default now()
);

create table if not exists public.user_badges (
  user_id uuid not null references public.profiles(id) on delete cascade,
  badge_id uuid not null references public.badges(id) on delete cascade,
  awarded_at timestamptz not null default now(),
  awarded_by uuid references public.profiles(id) on delete set null,
  primary key (user_id, badge_id)
);

create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  label text not null check (char_length(label) <= 40),
  url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'moderator')),
  created_at timestamptz not null default now()
);

create table if not exists public.profile_reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references auth.users(id) on delete set null,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  reason text not null check (char_length(reason) <= 500),
  status text not null default 'open' check (status in ('open', 'reviewing', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists profiles_username_idx on public.profiles (username);
create index if not exists social_links_user_sort_idx on public.social_links (user_id, sort_order);
create index if not exists profile_reports_status_idx on public.profile_reports (status, created_at desc);

alter table public.profiles enable row level security;
alter table public.badges enable row level security;
alter table public.user_badges enable row level security;
alter table public.social_links enable row level security;
alter table public.admin_roles enable row level security;
alter table public.profile_reports enable row level security;

-- Public profiles can be viewed when marked public; owners can manage their own row.
create policy "Public profiles are viewable" on public.profiles
  for select using (is_public = true or auth.uid() = id);
create policy "Users insert own profile" on public.profiles
  for insert with check (auth.uid() = id);
create policy "Users update own profile" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Badges are publicly viewable" on public.badges
  for select using (true);
create policy "User badges are viewable" on public.user_badges
  for select using (true);
create policy "Users can view own social links" on public.social_links
  for select using (
    exists (select 1 from public.profiles p where p.id = user_id and (p.is_public = true or p.id = auth.uid()))
  );
create policy "Users manage own social links" on public.social_links
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can view own admin role" on public.admin_roles
  for select using (auth.uid() = user_id);
create policy "Users can submit reports" on public.profile_reports
  for insert with check (reporter_id is null or reporter_id = auth.uid());
create policy "Users can view reports they submitted" on public.profile_reports
  for select using (reporter_id = auth.uid());

-- Create a profile row automatically after a new Auth user is registered.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
declare
  requested_username text;
begin
  requested_username := coalesce(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1));
  requested_username := regexp_replace(lower(requested_username), '[^a-z0-9_]', '', 'g');
  if length(requested_username) < 3 then requested_username := 'user_' || substr(new.id::text, 1, 8); end if;
  if length(requested_username) > 24 then requested_username := substr(requested_username, 1, 24); end if;
  if exists (select 1 from public.profiles p where p.username = requested_username) then
    requested_username := substr(requested_username, 1, 15) || '_' || substr(new.id::text, 1, 8);
  end if;
  insert into public.profiles (id, username, display_name)
  values (new.id, requested_username, requested_username)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

insert into public.badges (slug, name, description, icon) values
  ('first-steps', 'First Steps', 'Joined AxonProfile.', 'sparkles'),
  ('early-axon', 'Early Axon', 'One of the early members.', 'rocket'),
  ('link-master', 'Link Master', 'Built a complete link collection.', 'link'),
  ('verified', 'Verified', 'Profile verified by the platform team.', 'badge-check'),
  ('creator', 'Creator', 'Recognized for creating something great.', 'palette'),
  ('community', 'Community', 'Helped make the community better.', 'users'),
  ('supporter', 'Supporter', 'Supported the growth of AxonProfile.', 'heart'),
  ('veteran', 'Veteran', 'A long-standing member.', 'medal')
on conflict (slug) do nothing;
