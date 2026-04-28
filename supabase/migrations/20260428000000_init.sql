create table public.users (
  id uuid references auth.users not null primary key,
  monthly_income numeric default 0,
  weekly_work_hours numeric default 40,
  hourly_wage numeric default 0
);

create table public.user_categories (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users not null,
  category_id text not null,
  title text not null,
  regret_level integer default 0
);

create table public.transactions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.users not null,
  amount numeric not null,
  title text not null,
  category_id text not null,
  regret_level integer default 0,
  transaction_date date not null,
  hours_cost numeric default 0,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
