-- Create table for tasks
create table if not exists public.tasks (
  id text not null primary key, -- mapped from sheet id
  member_id text,
  member_name text,
  member_profile_url text,
  title text not null,
  task_detail_url text,
  due_date timestamptz,
  status text, -- '未完了', '完了'
  tool_type text, -- 'LINE', 'Mail', 'Slack', 'Other'
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table public.tasks enable row level security;

-- Policy for authenticated read (for dashboard)
create policy "Enable read access for authenticated users"
  on public.tasks for select
  to authenticated
  using (true);

-- Policy for service role write (for sync api)
create policy "Enable write access for service role"
  on public.tasks for all
  to service_role
  using (true);
