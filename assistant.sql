create table public.ai_use(uid uuid not null, day date not null, n int not null default 0, primary key(uid,day));
alter table public.ai_use enable row level security;
revoke all on public.ai_use from anon, authenticated;
create function public.ai_hit() returns void language plpgsql security definer set search_path to '' as $f$
declare m public.profiles:=private.me(); c int;
begin
  if m.role<>'admin' and coalesce((m.acc->>'kiosk')::boolean,false) then raise exception 'denied'; end if;
  insert into public.ai_use values(m.id,(now() at time zone 'Asia/Kolkata')::date,1)
  on conflict(uid,day) do update set n=public.ai_use.n+1 returning n into c;
  if c>200 then raise exception 'limit'; end if;
end $f$;
revoke all on function public.ai_hit() from public, anon;
grant execute on function public.ai_hit() to authenticated;
