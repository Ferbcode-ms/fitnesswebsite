-- ==============================================================================
-- DOHA IN-HOME PERSONAL TRAINING CMS ALIGNMENT
-- Updates schema constraints & default pages for Judy Yamout's customized routes.
-- ==============================================================================

-- 1. Expand testimonials.page_placement CHECK constraint to support /testimonials and /personal-training
ALTER TABLE public.testimonials
  DROP CONSTRAINT IF EXISTS testimonials_page_placement_check;

ALTER TABLE public.testimonials
  ADD CONSTRAINT testimonials_page_placement_check
  CHECK (page_placement IN ('all', 'home', 'about', 'classes', 'personal-training', 'testimonials'));

-- 2. Ensure customized public page slugs exist in public.pages for SEO & page_sections FK
INSERT INTO public.pages (slug, title, meta_title, meta_description, canonical_url, status)
VALUES
  (
    'personal-training',
    'One-to-One Home Personal Training',
    'One-to-One Home Personal Training | Judy Yamout',
    'Private, bespoke one-to-one personal fitness coaching in the comfort of your home in Doha, Qatar.',
    '/personal-training',
    'published'
  ),
  (
    'pricing',
    'Packages & Pricing',
    'Packages & Pricing | Judy Yamout In-Home Training',
    'Transparent packages for private 1-on-1 personal training at your home in Doha, Qatar. Single session, 8-session, and 12-session packages.',
    '/pricing',
    'published'
  ),
  (
    'testimonials',
    'Client Testimonials & Success Stories',
    'Client Testimonials | Judy Yamout In-Home Personal Training',
    'Real client reviews and success stories from women training 1-on-1 at home in Doha with Coach Judy Yamout.',
    '/testimonials',
    'published'
  )
ON CONFLICT (slug) DO NOTHING;

-- 3. Align site_settings defaults when legacy studio/online location is still stored
UPDATE public.site_settings
SET
  location = 'Doha, Qatar (In-Home Service Across Doha)',
  online_coaching_available = false,
  online_coaching_summary = '',
  in_person_training_available = true,
  in_person_summary = 'Accepting private in-home personal training clients across Doha, Qatar.',
  updated_at = timezone('utc'::text, now())
WHERE location ILIKE '%studio%' OR location ILIKE '%online%' OR location LIKE '[%';

