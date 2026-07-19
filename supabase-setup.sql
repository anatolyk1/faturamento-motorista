-- =====================================================================
--  FATURAMENTO DO MOTORISTA — configuração do banco (Supabase)
--  Rode este script UMA vez em: Supabase > SQL Editor > New query > Run
-- =====================================================================

-- 1) Tabela de lançamentos (cada dia de trabalho)
create table if not exists lancamentos (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users default auth.uid(),
  data         date not null,
  app          text not null,          -- 'Uber' | '99' | 'InDrive'
  receita      numeric default 0,
  viagens      integer default 0,
  horas        numeric default 0,
  km           numeric default 0,
  combustivel  numeric default 0,
  manutencao   numeric default 0,
  aluguel      numeric default 0,
  outros       numeric default 0,
  created_at   timestamptz default now()
);

-- 2) Tabela de metas (uma linha por usuário)
create table if not exists metas (
  user_id      uuid primary key references auth.users default auth.uid(),
  meta_diaria  numeric default 0,
  meta_mensal  numeric default 0
);

-- 3) Segurança: cada usuário só enxerga e mexe nos próprios dados
alter table lancamentos enable row level security;
alter table metas       enable row level security;

drop policy if exists "lanc_select" on lancamentos;
drop policy if exists "lanc_insert" on lancamentos;
drop policy if exists "lanc_update" on lancamentos;
drop policy if exists "lanc_delete" on lancamentos;
create policy "lanc_select" on lancamentos for select using (auth.uid() = user_id);
create policy "lanc_insert" on lancamentos for insert with check (auth.uid() = user_id);
create policy "lanc_update" on lancamentos for update using (auth.uid() = user_id);
create policy "lanc_delete" on lancamentos for delete using (auth.uid() = user_id);

drop policy if exists "metas_all" on metas;
create policy "metas_all" on metas for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Pronto! Agora é só usar o app.
