CREATE TABLE public.free_audit_requests (
 id uuid PRIMARY KEY,
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL,
 email text NOT NULL,
 phone text NOT NULL DEFAULT '',
 shopify_url text NOT NULL,
 brand_name text NOT NULL,
 sells text NOT NULL,
 traffic text NOT NULL DEFAULT '',
 revenue text NOT NULL DEFAULT '',
 help_with text[] NOT NULL DEFAULT '{}',
 biggest_problem text NOT NULL DEFAULT '',
 valuable_outcome text NOT NULL DEFAULT '',
 consent boolean NOT NULL
);
GRANT ALL ON public.free_audit_requests TO service_role;
ALTER TABLE public.free_audit_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server only audit request access" ON public.free_audit_requests FOR ALL TO service_role USING (true) WITH CHECK (true);