create table if not exists promo_clicks (
  event text not null,
  created_at timestamptz not null default now()
);

create index if not exists promo_clicks_event_created on promo_clicks (event, created_at);
