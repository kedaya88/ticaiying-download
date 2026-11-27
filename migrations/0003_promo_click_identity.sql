alter table promo_clicks add column if not exists click_id text;
alter table promo_clicks add column if not exists vid text;
alter table promo_clicks add column if not exists path text;
alter table promo_clicks add column if not exists referrer text;
alter table promo_clicks add column if not exists channel text;
alter table promo_clicks add column if not exists dest text;
alter table promo_clicks add column if not exists batch text;
alter table promo_clicks add column if not exists ts timestamptz;

create index if not exists promo_clicks_vid on promo_clicks (vid);
create index if not exists promo_clicks_click_id on promo_clicks (click_id);
