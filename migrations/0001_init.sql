-- Times are milliseconds since 1970. Yes/no columns hold 1 or 0.

create table groups (
  id text primary key,
  code text not null unique,
  name text not null,
  budget integer check (budget > 0),
  exchange_date text,
  created_at integer not null,
  started_at integer,
  reveal_at integer,
  -- Marks which attempt started the group, so only that one saves matches.
  start_id text
);

create table members (
  id text primary key,
  group_id text not null references groups (id) on delete cascade,
  name text not null,
  -- The name without case or extra spaces, so names stay unique in a group.
  name_key text not null,
  gender text check (gender in ('girl', 'boy')),
  wishlist text,
  is_owner integer not null default 0,
  taking_part integer not null default 1,
  status text not null check (status in ('pending', 'approved')),
  token_hash text not null unique,
  gives_to text references members (id) on delete set null,
  opened_at integer,
  gift_ready integer not null default 0,
  created_at integer not null,
  unique (group_id, name_key),
  check (taking_part = 0 or gender is not null)
);

create table boxes (
  id text primary key,
  style text not null check (style in ('red', 'green', 'white')),
  message text not null,
  sender_name text not null,
  token_hash text not null,
  guesses_used integer not null default 0 check (guesses_used between 0 and 3),
  guessed_at integer,
  reported_at integer,
  created_at integer not null
);
