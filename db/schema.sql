create table if not exists groups (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  name text not null,
  budget integer check (budget > 0),
  exchange_date date,
  created_at timestamptz not null default now(),
  started_at timestamptz,
  reveal_at timestamptz
);

create table if not exists members (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references groups (id) on delete cascade,
  name text not null,
  gender text check (gender in ('girl', 'boy')),
  wishlist text,
  is_owner boolean not null default false,
  taking_part boolean not null default true,
  status text not null check (status in ('pending', 'approved')),
  token_hash text not null unique,
  gives_to uuid references members (id) on delete set null,
  opened_at timestamptz,
  gift_ready boolean not null default false,
  created_at timestamptz not null default now(),
  check (not taking_part or gender is not null)
);

create unique index if not exists members_group_name on members (group_id, lower(name));

create table if not exists boxes (
  id text primary key,
  style text not null check (style in ('red', 'green', 'white')),
  message text not null,
  sender_name text not null,
  token_hash text not null,
  guesses_used smallint not null default 0 check (guesses_used between 0 and 3),
  guessed_at timestamptz,
  reported_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists rate_limits (
  key text primary key,
  count integer not null,
  expires_at timestamptz not null
);
