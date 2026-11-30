-- ==============================================================================
-- DevCircle Ghana - Production Supabase Database Schema
-- Run this script in your Supabase Dashboard: SQL Editor -> New Query -> Run
-- ==============================================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ------------------------------------------------------------------------------
-- 1. PROFILES TABLE (Linked directly to Supabase auth.users)
-- ------------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  name text not null,
  username text unique not null,
  avatar text default 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80',
  role text default 'Software Engineer',
  bio text default 'Building great software from Ghana 🇬🇭',
  location text default 'Accra, Ghana 🇬🇭',
  skills text[] default array['TypeScript', 'React Native'],
  github_url text default '',
  portfolio_url text default '',
  website_url text default '',
  is_verified boolean default false,
  followers_count integer default 0,
  following_count integer default 0,
  posts_count integer default 0,
  joined_date text default to_char(now(), 'Mon YYYY'),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on profiles
alter table public.profiles enable row level security;

-- Policies for profiles
create policy "Public profiles are viewable by everyone."
  on public.profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on public.profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update their own profile."
  on public.profiles for update
  using ( auth.uid() = id );

-- Trigger to automatically create a profile when a new user signs up via Supabase Auth
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, name, username, avatar, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'avatar', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80'),
    coalesce(new.raw_user_meta_data->>'role', 'Full-Stack Developer')
  );
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ------------------------------------------------------------------------------
-- 2. COMMUNITIES TABLE
-- ------------------------------------------------------------------------------
create table if not exists public.communities (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text unique not null,
  description text not null,
  avatar text not null,
  banner_url text,
  category text not null default 'General Tech',
  members_count integer default 1,
  posts_count integer default 0,
  creator_id uuid references public.profiles(id) on delete set null,
  tags text[] default array[]::text[],
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.communities enable row level security;

create policy "Communities are viewable by everyone"
  on public.communities for select
  using ( true );

create policy "Authenticated users can create communities"
  on public.communities for insert
  with check ( auth.role() = 'authenticated' );

create policy "Creators can update their communities"
  on public.communities for update
  using ( auth.uid() = creator_id );

-- ------------------------------------------------------------------------------
-- 3. POSTS TABLE
-- ------------------------------------------------------------------------------
create table if not exists public.posts (
  id uuid default uuid_generate_v4() primary key,
  author_id uuid references public.profiles(id) on delete cascade not null,
  community_id uuid references public.communities(id) on delete set null,
  type text not null default 'discussion',
  category text not null default 'ghana_tech',
  title text,
  content text not null,
  code_snippet jsonb,
  image_url text,
  video_url text,
  media_type text,
  video_duration text,
  project_meta jsonb,
  tags text[] default array[]::text[],
  likes_count integer default 0,
  comments_count integer default 0,
  bookmarks_count integer default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.posts enable row level security;

create policy "Posts are viewable by everyone"
  on public.posts for select
  using ( true );

create policy "Authenticated users can create posts"
  on public.posts for insert
  with check ( auth.role() = 'authenticated' );

create policy "Users can update their own posts"
  on public.posts for update
  using ( auth.uid() = author_id );

create policy "Users can delete their own posts"
  on public.posts for delete
  using ( auth.uid() = author_id );

-- ------------------------------------------------------------------------------
-- 4. COMMENTS TABLE
-- ------------------------------------------------------------------------------
create table if not exists public.comments (
  id uuid default uuid_generate_v4() primary key,
  post_id uuid references public.posts(id) on delete cascade not null,
  author_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  likes_count integer default 0,
  parent_comment_id uuid references public.comments(id) on delete cascade,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.comments enable row level security;

create policy "Comments are viewable by everyone"
  on public.comments for select
  using ( true );

create policy "Authenticated users can post comments"
  on public.comments for insert
  with check ( auth.role() = 'authenticated' );

create policy "Users can delete their own comments"
  on public.comments for delete
  using ( auth.uid() = author_id );

-- ------------------------------------------------------------------------------
-- 5. LIKES & BOOKMARKS
-- ------------------------------------------------------------------------------
create table if not exists public.likes (
  post_id uuid references public.posts(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (post_id, user_id)
);

alter table public.likes enable row level security;

create policy "Likes are viewable by everyone"
  on public.likes for select
  using ( true );

create policy "Authenticated users can toggle likes"
  on public.likes for insert
  with check ( auth.uid() = user_id );

create policy "Users can remove their likes"
  on public.likes for delete
  using ( auth.uid() = user_id );

create table if not exists public.bookmarks (
  post_id uuid references public.posts(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (post_id, user_id)
);

alter table public.bookmarks enable row level security;

create policy "Users can view their own bookmarks"
  on public.bookmarks for select
  using ( auth.uid() = user_id );

create policy "Users can bookmark posts"
  on public.bookmarks for insert
  with check ( auth.uid() = user_id );

create policy "Users can remove their bookmarks"
  on public.bookmarks for delete
  using ( auth.uid() = user_id );

-- ------------------------------------------------------------------------------
-- 6. STORAGE BUCKETS (Avatars & Post Media)
-- ------------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('devcircle-media', 'devcircle-media', true)
on conflict (id) do nothing;

create policy "Public Access to DevCircle Media"
  on storage.objects for select
  using ( bucket_id = 'devcircle-media' );

create policy "Authenticated users can upload media"
  on storage.objects for insert
  with check ( bucket_id = 'devcircle-media' and auth.role() = 'authenticated' );
