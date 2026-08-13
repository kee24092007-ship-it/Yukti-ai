-- Supabase table definitions for YUKTI AI

create table profiles (
  id uuid primary key,
  role text not null,
  full_name text,
  target_role text,
  created_at timestamp with time zone default timezone('utc', now())
);

create table candidate_profiles (
  id uuid references profiles(id) on delete cascade,
  resume_url text,
  experience_level text,
  skills text[],
  projects text[],
  certifications text[],
  created_at timestamp with time zone default timezone('utc', now())
);

create table recruiter_profiles (
  id uuid references profiles(id) on delete cascade,
  company text,
  department text,
  created_at timestamp with time zone default timezone('utc', now())
);

create table resumes (
  id serial primary key,
  user_id uuid references profiles(id),
  file_url text,
  parsed jsonb,
  uploaded_at timestamp with time zone default timezone('utc', now())
);

create table jobs (
  id serial primary key,
  title text not null,
  department text,
  location text,
  experience text,
  required_skills text[],
  optional_skills text[],
  description text,
  created_at timestamp with time zone default timezone('utc', now())
);

create table interviews (
  id serial primary key,
  candidate_id uuid references profiles(id),
  target_role text,
  experience text,
  interview_type text,
  difficulty text,
  duration_minutes int,
  question_count int,
  sections text[],
  status text,
  created_at timestamp with time zone default timezone('utc', now())
);

create table questions (
  id serial primary key,
  interview_id int references interviews(id) on delete cascade,
  text text,
  question_type text,
  difficulty text,
  created_at timestamp with time zone default timezone('utc', now())
);

create table answers (
  id serial primary key,
  interview_id int references interviews(id) on delete cascade,
  question_id int references questions(id) on delete cascade,
  answer_text text,
  created_at timestamp with time zone default timezone('utc', now())
);

create table coding_problems (
  id serial primary key,
  title text,
  description text,
  stdin text,
  expected_output text,
  language text,
  created_at timestamp with time zone default timezone('utc', now())
);

create table coding_submissions (
  id serial primary key,
  interview_id int references interviews(id) on delete cascade,
  problem_id int references coding_problems(id),
  language text,
  source_code text,
  result jsonb,
  submitted_at timestamp with time zone default timezone('utc', now())
);

create table interview_reports (
  id serial primary key,
  interview_id int references interviews(id) on delete cascade,
  report jsonb,
  created_at timestamp with time zone default timezone('utc', now())
);

create table session_events (
  id serial primary key,
  interview_id int references interviews(id) on delete cascade,
  event_type text,
  event_detail text,
  created_at timestamp with time zone default timezone('utc', now())
);
