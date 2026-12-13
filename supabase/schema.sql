-- ============================================================
-- Concurso TI PI • Supabase (PostgreSQL)
-- Execute este arquivo inteiro no Supabase > SQL Editor.
--
-- O app usa autenticação anônima do Supabase. Cada navegador recebe
-- um usuário anônimo e só pode ler/escrever os próprios registros.
-- Ative em: Authentication > Providers > Anonymous Sign-ins.
-- ============================================================

create extension if not exists pgcrypto;

-- Progresso dos atalhos marcados como estudados
create table if not exists public.shortcut_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  shortcut_id text not null,
  studied boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (user_id, shortcut_id)
);

-- Progresso dos flashcards (known = já sei, review = revisar)
create table if not exists public.flashcard_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  card_id text not null,
  status text not null check (status in ('known', 'review')),
  updated_at timestamptz not null default now(),
  primary key (user_id, card_id)
);

-- Tentativas de questões (banco, flashcards e simulados)
create table if not exists public.question_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  subject text not null default '',
  selected_index integer check (selected_index between 0 and 4),
  is_correct boolean not null,
  created_at timestamptz not null default now()
);

create index if not exists shortcut_progress_user_idx
  on public.shortcut_progress(user_id);

create index if not exists flashcard_progress_user_idx
  on public.flashcard_progress(user_id);

create index if not exists question_attempts_user_created_idx
  on public.question_attempts(user_id, created_at desc);

create index if not exists question_attempts_question_idx
  on public.question_attempts(user_id, question_id);

-- ------------------------------------------------------------
-- Row Level Security
-- ------------------------------------------------------------
alter table public.shortcut_progress enable row level security;
alter table public.flashcard_progress enable row level security;
alter table public.question_attempts enable row level security;

drop policy if exists "Users manage own shortcut progress" on public.shortcut_progress;
create policy "Users manage own shortcut progress"
on public.shortcut_progress
for all to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users manage own flashcard progress" on public.flashcard_progress;
create policy "Users manage own flashcard progress"
on public.flashcard_progress
for all to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users manage own question attempts" on public.question_attempts;
create policy "Users manage own question attempts"
on public.question_attempts
for all to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- ------------------------------------------------------------
-- Observações de segurança
-- ------------------------------------------------------------
-- 1. Use apenas a chave "anon public" no frontend.
-- 2. Nunca exponha a chave service_role/secret.
-- 3. As políticas acima impedem que um usuário leia os dados de outro.
-- 4. O conteúdo do site (atalhos e questões) é estático; o banco guarda
--    somente o progresso de estudo de cada usuário.
