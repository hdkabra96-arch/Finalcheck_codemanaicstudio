-- Codemanaic Studio - Supabase PostgreSQL Database Schema
-- Run this in your Supabase SQL Editor to initialize your tables, relationships, and RLS policies.

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- 1. ROLES TABLE (Admin, Editor, Student, Customer)
create table public.roles (
    id uuid default uuid_generate_v4() primary key,
    name text not null unique,
    description text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed Roles
insert into public.roles (name, description) values
('Admin', 'Full administrative access to all modules, settings, and users.'),
('Editor', 'Access to manage services, blogs, portfolio, courses, and resources.'),
('Student', 'Access to view enrolled courses, downloads, and personal notes.'),
('Customer', 'Access to view enquiries and submit feedback.');

-- 2. PROFILES / USERS TABLE (Linked to auth.users)
create table public.profiles (
    id uuid references auth.users on delete cascade primary key,
    email text not null,
    full_name text,
    avatar_url text,
    role_id uuid references public.roles(id) default null,
    phone text,
    country text,
    company text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS on profiles
alter table public.profiles enable row level security;

-- 3. CATEGORIES TABLE
create table public.categories (
    id uuid default uuid_generate_v4() primary key,
    name text not null unique,
    slug text not null unique,
    type text not null check (type in ('service', 'portfolio', 'blog', 'course', 'resource')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed Initial Categories
insert into public.categories (name, slug, type) values
('Website Development', 'website-development', 'service'),
('Android Development', 'android-development', 'service'),
('Custom Software', 'custom-software', 'service'),
('AI & Automation', 'ai-automation', 'service'),
('Mobile Apps', 'mobile-apps', 'portfolio'),
('Web Apps', 'web-apps', 'portfolio'),
('AI Solutions', 'ai-solutions', 'portfolio'),
('Engineering', 'engineering', 'blog'),
('Tutorials', 'tutorials', 'blog'),
('Programming', 'programming', 'course'),
('Data Analytics', 'data-analytics', 'course'),
('Templates', 'templates', 'resource'),
('Free Notes', 'free-notes', 'resource');

-- 4. SERVICES TABLE
create table public.services (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    slug text not null unique,
    category_id uuid references public.categories(id) on delete set null,
    description text not null,
    features text[] not null default '{}',
    price_starting numeric(10, 2) not null default 0.00,
    image_url text,
    status text not null default 'active' check (status in ('active', 'draft', 'inactive')),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 5. PORTFOLIO TABLE
create table public.portfolio (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    slug text not null unique,
    description text not null,
    category_id uuid references public.categories(id) on delete set null,
    technologies text[] not null default '{}',
    image_urls text[] not null default '{}',
    live_url text,
    github_url text,
    featured boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 6. BLOGS TABLE
create table public.blogs (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    slug text not null unique,
    content text not null,
    featured_image text,
    category_id uuid references public.categories(id) on delete set null,
    tags text[] not null default '{}',
    seo_title text,
    seo_description text,
    status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
    author_id uuid references public.profiles(id) on delete set null,
    likes_count integer default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Blog Comments
create table public.blog_comments (
    id uuid default uuid_generate_v4() primary key,
    blog_id uuid references public.blogs(id) on delete cascade not null,
    profile_id uuid references public.profiles(id) on delete cascade not null,
    content text not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Blog Likes track (to prevent duplicate likes)
create table public.blog_likes (
    id uuid default uuid_generate_v4() primary key,
    blog_id uuid references public.blogs(id) on delete cascade not null,
    profile_id uuid references public.profiles(id) on delete cascade not null,
    unique(blog_id, profile_id)
);

-- 7. COURSES TABLE
create table public.courses (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    slug text not null unique,
    category_id uuid references public.categories(id) on delete set null,
    description text not null,
    thumbnail_url text,
    price numeric(10, 2) not null default 0.00,
    duration text not null,
    video_url text,
    notes_url text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Course Enrollments
create table public.course_enrollments (
    id uuid default uuid_generate_v4() primary key,
    course_id uuid references public.courses(id) on delete cascade not null,
    profile_id uuid references public.profiles(id) on delete cascade not null,
    enrolled_at timestamp with time zone default timezone('utc'::text, now()) not null,
    unique(course_id, profile_id)
);

-- 8. DOWNLOADS / RESOURCES TABLE
create table public.downloads (
    id uuid default uuid_generate_v4() primary key,
    title text not null,
    description text,
    file_type text not null check (file_type in ('PDF', 'ZIP', 'Image', 'Video', 'Template')),
    file_url text not null,
    category_id uuid references public.categories(id) on delete set null,
    download_count integer default 0,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 9. ENQUIRIES TABLE
create table public.enquiries (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    email text not null,
    phone text,
    subject text not null,
    message text not null,
    status text not null default 'pending' check (status in ('pending', 'in-progress', 'replied', 'closed')),
    reply_message text,
    replied_at timestamp with time zone,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 10. TESTIMONIALS TABLE
create table public.testimonials (
    id uuid default uuid_generate_v4() primary key,
    name text not null,
    designation text,
    company text,
    country text not null,
    review text not null,
    rating integer not null check (rating >= 1 and rating <= 5),
    photo_url text,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 11. SETTINGS TABLE
create table public.settings (
    key text primary key,
    value jsonb not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed Initial Settings
insert into public.settings (key, value) values
('website_info', '{"name": "Codemanaic Studio", "logo_url": "", "favicon_url": ""}'::jsonb),
('contact_info', '{"email": "contact@codemanaic.com", "phone": "+1234567890", "address": "Tech Boulevard, Silicon Valley, CA", "whatsapp": "1234567890"}'::jsonb),
('smtp_info', '{"host": "smtp.mailtrap.io", "port": 2525, "user": "", "pass": ""}'::jsonb),
('seo_info', '{"meta_title": "Codemanaic Studio - Dynamic Digital Solutions", "meta_description": "We build premium websites, mobile applications, and custom AI systems to accelerate business growth."}'::jsonb),
('social_links', '{"facebook": "https://facebook.com", "twitter": "https://twitter.com", "linkedin": "https://linkedin.com", "github": "https://github.com"}'::jsonb),
('analytics_info', '{"google_analytics_id": "G-XXXXXXXXXX"}'::jsonb);

-- 12. NEWSLETTER SUBSCRIBERS TABLE
create table public.newsletter (
    id uuid default uuid_generate_v4() primary key,
    email text not null unique,
    subscribed_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 13. AUTOMATIC USER PROFILE TRIGGER
-- Trigger function to automatically insert profile when auth.users is created
create or replace function public.handle_new_user()
returns trigger as $$
declare
  default_role_id uuid;
begin
  select id into default_role_id from public.roles where name = 'Customer' limit 1;
  
  insert into public.profiles (id, email, full_name, avatar_url, role_id)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'avatar_url', ''),
    default_role_id
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ROW LEVEL SECURITY (RLS) POLICIES

-- Profiles RLS
create policy "Public profiles are viewable by everyone" on public.profiles
    for select using (true);

create policy "Users can update their own profile" on public.profiles
    for update using (auth.uid() = id);

-- Services RLS
create policy "Services are readable by everyone" on public.services
    for select using (true);

create policy "Services are editable by Admin or Editor" on public.services
    for all using (
        exists (
            select 1 from public.profiles
            join public.roles on profiles.role_id = roles.id
            where profiles.id = auth.uid() and roles.name in ('Admin', 'Editor')
        )
    );

-- Portfolio RLS
create policy "Portfolio is readable by everyone" on public.portfolio
    for select using (true);

create policy "Portfolio is editable by Admin or Editor" on public.portfolio
    for all using (
        exists (
            select 1 from public.profiles
            join public.roles on profiles.role_id = roles.id
            where profiles.id = auth.uid() and roles.name in ('Admin', 'Editor')
        )
    );

-- Blogs RLS
create policy "Published blogs are readable by everyone" on public.blogs
    for select using (status = 'published' or auth.uid() = author_id);

create policy "Blogs are editable by Admin or Editor or Owner" on public.blogs
    for all using (
        exists (
            select 1 from public.profiles
            join public.roles on profiles.role_id = roles.id
            where profiles.id = auth.uid() and (roles.name in ('Admin', 'Editor') or auth.uid() = author_id)
        )
    );

-- Courses RLS
create policy "Courses are readable by everyone" on public.courses
    for select using (true);

create policy "Courses are editable by Admin or Editor" on public.courses
    for all using (
        exists (
            select 1 from public.profiles
            join public.roles on profiles.role_id = roles.id
            where profiles.id = auth.uid() and roles.name in ('Admin', 'Editor')
        )
    );

-- Downloads RLS
create policy "Downloads are readable by everyone" on public.downloads
    for select using (true);

create policy "Downloads are manageable by Admin or Editor" on public.downloads
    for all using (
        exists (
            select 1 from public.profiles
            join public.roles on profiles.role_id = roles.id
            where profiles.id = auth.uid() and roles.name in ('Admin', 'Editor')
        )
    );

-- Enquiries RLS
create policy "Enquiries can be submitted by anyone" on public.enquiries
    for insert with check (true);

create policy "Enquiries are manageable by Admin" on public.enquiries
    for all using (
        exists (
            select 1 from public.profiles
            join public.roles on profiles.role_id = roles.id
            where profiles.id = auth.uid() and roles.name = 'Admin'
        )
    );

-- Testimonials RLS
create policy "Testimonials are readable by everyone" on public.testimonials
    for select using (true);

create policy "Testimonials are manageable by Admin or Editor" on public.testimonials
    for all using (
        exists (
            select 1 from public.profiles
            join public.roles on profiles.role_id = roles.id
            where profiles.id = auth.uid() and roles.name in ('Admin', 'Editor')
        )
    );

-- Settings RLS
create policy "Settings are readable by everyone" on public.settings
    for select using (true);

create policy "Settings are manageable by Admin" on public.settings
    for all using (
        exists (
            select 1 from public.profiles
            join public.roles on profiles.role_id = roles.id
            where profiles.id = auth.uid() and roles.name = 'Admin'
        )
    );

-- Create Indexes for performance
create index if not exists idx_services_slug on public.services(slug);
create index if not exists idx_portfolio_slug on public.portfolio(slug);
create index if not exists idx_blogs_slug on public.blogs(slug);
create index if not exists idx_blogs_status on public.blogs(status);
create index if not exists idx_courses_slug on public.courses(slug);
create index if not exists idx_enquiries_status on public.enquiries(status);
