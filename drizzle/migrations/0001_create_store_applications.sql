CREATE TABLE public.store_applications (
 id uuid PRIMARY KEY,
 created_at timestamptz NOT NULL DEFAULT now(),
 token_hash text NOT NULL,
 name text NOT NULL,
 email text NOT NULL,
 whatsapp text NOT NULL,
 country text NOT NULL,
 brand_name text NOT NULL,
 niche text NOT NULL,
 package_id text NOT NULL,
 price_usd integer NOT NULL,
 answers jsonb NOT NULL
);
GRANT ALL ON public.store_applications TO service_role;
ALTER TABLE public.store_applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server only application access" ON public.store_applications FOR ALL TO service_role USING (true) WITH CHECK (true);