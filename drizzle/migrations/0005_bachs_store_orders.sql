ALTER TABLE public.store_applications
  ADD COLUMN order_reference text,
  ADD COLUMN amount numeric(12,2),
  ADD COLUMN currency text NOT NULL DEFAULT 'USD',
  ADD COLUMN payment_status text NOT NULL DEFAULT 'pending_payment',
  ADD COLUMN checkout_attempts integer NOT NULL DEFAULT 0,
  ADD COLUMN bachs_checkout_id text,
  ADD COLUMN bachs_checkout_url text,
  ADD COLUMN bachs_charge_id text,
  ADD COLUMN last_payment_error text,
  ADD COLUMN paid_at timestamptz,
  ADD COLUMN refunded_at timestamptz,
  ADD COLUMN updated_at timestamptz NOT NULL DEFAULT now();

UPDATE public.store_applications
SET order_reference = 'TT-PBS-' || upper(substr(replace(id::text, '-', ''), 1, 12)),
    amount = price_usd
WHERE order_reference IS NULL;

ALTER TABLE public.store_applications
  ADD CONSTRAINT store_applications_order_reference_key UNIQUE (order_reference),
  ADD CONSTRAINT store_applications_bachs_checkout_id_key UNIQUE (bachs_checkout_id),
  ADD CONSTRAINT store_applications_payment_status_check CHECK (payment_status IN ('pending_payment','paid','payment_failed','cancelled','refunded'));

CREATE TABLE public.store_order_checkouts (
  checkout_id text PRIMARY KEY,
  application_id uuid NOT NULL REFERENCES public.store_applications(id) ON DELETE CASCADE,
  reference text NOT NULL UNIQUE,
  checkout_url text NOT NULL,
  amount numeric(12,2) NOT NULL,
  currency text NOT NULL,
  status text NOT NULL DEFAULT 'open',
  expires_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX store_order_checkouts_application_idx ON public.store_order_checkouts(application_id);
GRANT ALL ON public.store_order_checkouts TO service_role;
ALTER TABLE public.store_order_checkouts ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server only checkout access" ON public.store_order_checkouts FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE TABLE public.bachs_webhook_events (
  id text PRIMARY KEY,
  type text NOT NULL,
  event_created_at timestamptz,
  received_at timestamptz NOT NULL DEFAULT now(),
  processed_at timestamptz,
  outcome text,
  payload jsonb NOT NULL
);
GRANT ALL ON public.bachs_webhook_events TO service_role;
ALTER TABLE public.bachs_webhook_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Server only webhook access" ON public.bachs_webhook_events FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE TYPE public.app_role AS ENUM ('admin');
CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role) $$;

GRANT SELECT ON public.store_applications TO authenticated;
GRANT SELECT ON public.store_order_checkouts TO authenticated;
GRANT SELECT ON public.email_send_log TO authenticated;
CREATE POLICY "Admins read store orders" ON public.store_applications FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins read order checkouts" ON public.store_order_checkouts FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins read email log" ON public.email_send_log FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));