CREATE TABLE public.consultation_requests (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 submission_id uuid NOT NULL UNIQUE,
 created_at timestamptz NOT NULL DEFAULT now(),
 name text NOT NULL,
 email text NOT NULL,
 company text NOT NULL,
 website text NOT NULL,
 service text NOT NULL,
 challenge text NOT NULL,
 revenue text NOT NULL,
 traffic text NOT NULL,
 budget text NOT NULL,
 timeline text NOT NULL,
 notes text NOT NULL DEFAULT ''
);
GRANT ALL ON public.consultation_requests TO service_role;
ALTER TABLE public.consultation_requests ENABLE ROW LEVEL SECURITY;