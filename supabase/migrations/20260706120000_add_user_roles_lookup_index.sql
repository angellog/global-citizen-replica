-- has_role() is called from nearly every RLS policy in this schema and
-- filters user_roles by (user_id, role) on every invocation. Postgres does
-- not auto-index foreign key columns, so without this the lookup is a seq
-- scan on every RLS-checked query. Cheap at current table size; won't stay
-- that way.
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id_role
ON public.user_roles (user_id, role);
