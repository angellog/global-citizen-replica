-- Add new columns to programs table for detailed info
ALTER TABLE public.programs ADD COLUMN IF NOT EXISTS capital text;
ALTER TABLE public.programs ADD COLUMN IF NOT EXISTS currency text;
ALTER TABLE public.programs ADD COLUMN IF NOT EXISTS languages text[];
ALTER TABLE public.programs ADD COLUMN IF NOT EXISTS visa_free_countries integer;
ALTER TABLE public.programs ADD COLUMN IF NOT EXISTS investment_options jsonb;
ALTER TABLE public.programs ADD COLUMN IF NOT EXISTS faqs jsonb;

-- Create team_members table
CREATE TABLE public.team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  bio text,
  image_url text,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view team members"
ON public.team_members FOR SELECT
USING (true);

CREATE POLICY "Admins can manage team members"
ON public.team_members FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- Create case_studies table
CREATE TABLE public.case_studies (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  category text NOT NULL,
  read_time integer DEFAULT 5,
  summary text,
  content text,
  image_url text,
  published boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published case studies"
ON public.case_studies FOR SELECT
USING (published = true);

CREATE POLICY "Admins can manage case studies"
ON public.case_studies FOR ALL
USING (public.has_role(auth.uid(), 'admin'));

-- Create quiz_responses table
CREATE TABLE public.quiz_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  answers jsonb NOT NULL,
  recommended_programs uuid[],
  email text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.quiz_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit quiz"
ON public.quiz_responses FOR INSERT
WITH CHECK (true);

CREATE POLICY "Admins can view quiz responses"
ON public.quiz_responses FOR SELECT
USING (public.has_role(auth.uid(), 'admin'));

-- Create site_settings table for configurable content
CREATE TABLE public.site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value jsonb NOT NULL,
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view site settings"
ON public.site_settings FOR SELECT
USING (true);

CREATE POLICY "Admins can manage site settings"
ON public.site_settings FOR ALL
USING (public.has_role(auth.uid(), 'admin'));