-- Tasks may be personal to-dos without a related contact or lead.
alter table public.tasks drop constraint if exists tasks_check;
