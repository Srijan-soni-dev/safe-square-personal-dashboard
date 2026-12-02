-- =====================================================================
-- Safe Square Property Management : Step 8 migration
-- BHK field + Instagram URL. Google Maps URL uses your existing map_link.
-- latitude / longitude are NOT touched or removed. Safe to re-run.
-- =====================================================================

-- 1. New columns (map_link is only added if it is somehow missing)
alter table public.properties
  add column if not exists bhk_type      text not null default '',
  add column if not exists instagram_url text not null default '',
  add column if not exists map_link      text not null default '';

-- 2. Only allow the BHK values used by the dropdown ('' = not specified)
alter table public.properties drop constraint if exists properties_bhk_type_check;
alter table public.properties add  constraint properties_bhk_type_check
  check (bhk_type in ('', '1 RK', '1 BHK', '2 BHK', '3 BHK', '4 BHK', '5 BHK', '6+ BHK'));

-- 3. Index for the BHK filter
create index if not exists idx_properties_bhk_type on public.properties (bhk_type);

-- 4. Make the API see the new columns immediately
notify pgrst, 'reload schema';

-- 5. Check: should list 3 rows
select column_name, data_type
  from information_schema.columns
 where table_schema = 'public' and table_name = 'properties'
   and column_name in ('bhk_type', 'instagram_url', 'map_link')
 order by column_name;
