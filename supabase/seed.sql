-- ==============================================================================
-- DOHA IN-HOME COACHING: CLEAN SEED DATA FOR CMS TABLES
-- Aligned with Judy Yamout's customized pages (/personal-training, /pricing, /testimonials)
-- ==============================================================================

-- 1. Site Settings
INSERT INTO public.site_settings (
  business_name,
  coach_name,
  tagline,
  description,
  contact_email,
  phone_number,
  location,
  instagram_url,
  online_coaching_available,
  online_coaching_summary,
  in_person_training_available,
  in_person_summary
) VALUES (
  'judyyamout',
  'Judy Yamout',
  'Private One-to-One Personal Training in the Comfort of Your Home',
  'Exclusive one-to-one home personal fitness training in Doha, Qatar by Judy Yamout (IFBB Elite Pro Athlete). Delivering customized strength coaching, body recomposition, and competition posing directly to your doorstep.',
  'coach@fitness.com',
  '+974 0000 0000',
  'Doha, Qatar (In-Home Service Across Doha)',
  'https://www.instagram.com/coach_jy_/',
  false,
  '',
  true,
  'Accepting private in-home personal training clients across Doha, Qatar.'
) ON CONFLICT DO NOTHING;

-- 2. Pages
INSERT INTO public.pages (slug, title, meta_title, meta_description, canonical_url, status)
VALUES
  ('home', 'Homepage', 'judyyamout | Private One-to-One Personal Training in the Comfort of Your Home', 'Exclusive one-to-one home personal fitness training in Doha, Qatar by Judy Yamout (IFBB Elite Pro Athlete).', '/', 'published'),
  ('personal-training', 'One-to-One Home Personal Training', 'One-to-One Home Personal Training | Judy Yamout', 'Private, bespoke one-to-one personal fitness coaching in the comfort of your home in Doha, Qatar.', '/personal-training', 'published'),
  ('pricing', 'Packages & Pricing', 'Packages & Pricing | Judy Yamout In-Home Training', 'Transparent packages for private 1-on-1 personal training at your home in Doha, Qatar.', '/pricing', 'published'),
  ('about', 'About Coach Judy Yamout', 'About Judy Yamout | Doha In-Home Personal Trainer', 'Meet Judy Yamout, IFBB Elite Pro Athlete and private female strength coach offering 1-on-1 in-home personal training across Doha.', '/about', 'published'),
  ('testimonials', 'Client Testimonials', 'Client Testimonials | Judy Yamout In-Home Personal Training', 'Real client reviews and success stories from women training 1-on-1 at home in Doha with Coach Judy Yamout.', '/testimonials', 'published'),
  ('contact', 'Contact & In-Home Inquiries', 'Contact & In-Home Inquiries | Judy Yamout', 'Get in touch with Coach Judy Yamout regarding private 1-on-1 in-home personal training in Doha, Qatar.', '/contact', 'published'),
  ('appointments', 'Book Consultation', 'Book In-Home Consultation | Judy Yamout', 'Request your private 1-on-1 in-home personal training consultation across Doha, Qatar.', '/appointments', 'published')
ON CONFLICT (slug) DO NOTHING;

-- 3. Home Program Folder Cards (public.classes)
INSERT INTO public.classes (title, subtitle, badge, description, specs, image_url, cta_text, cta_link, order_index, status)
VALUES
  (
    '60-MIN SINGLE SESSION',
    'SINGLE PRIVATE SESSION • DOHA IN-HOME',
    '60 MIN',
    '60-minute private 1-on-1 training delivered in the comfort of your home in Doha with all resistance equipment provided.',
    '["60 Minutes • 1 Private In-Home Session", "Full Movement & Posture Assessment", "All Resistance Equipment Brought to You", "Hands-On Biomechanics & Form Coaching"]'::jsonb,
    '/images/card-foundations.jpg',
    'BOOK 60-MIN SESSION',
    '/appointments?package=single-session',
    1,
    'published'
  ),
  (
    '8 SESSIONS PACKAGE',
    '2 SESSIONS / WEEK • MOST POPULAR',
    '4 WEEKS',
    'Eight private 60-minute in-home sessions over 4 weeks designed to build strength and noticeable body recomposition.',
    '["8 Private 60-Min In-Home Sessions (4 Weeks)", "Custom Strength & Recomposition Split", "Equipment Brought to Your Doorstep", "Ongoing Progress & Form Guidance"]'::jsonb,
    '/images/card-strength.jpg',
    'SELECT 8 SESSIONS',
    '/appointments?package=8-sessions',
    2,
    'published'
  ),
  (
    '6-WEEK (12 SESSIONS) PROGRAM',
    '2–3 SESSIONS / WEEK • FULL TRANSFORMATION',
    '6 WEEKS',
    'Twelve private 60-minute in-home sessions across 6 weeks with progressive overload and optional IFBB Elite Pro posing.',
    '["12 Private 60-Min In-Home Sessions (6 Weeks)", "Progressive Overload & Body Sculpting", "Weekly Body Composition & Progress Tracking", "Includes IFBB Elite Pro Posing (Optional)"]'::jsonb,
    '/images/card-hybrid.jpg',
    'SELECT 6-WEEK PROGRAM',
    '/appointments?package=12-sessions',
    3,
    'published'
  )
ON CONFLICT DO NOTHING;

-- 4. Pricing Packages (public.services)
INSERT INTO public.services (title, service_type, badge, summary, features, pricing_tier, cta_text, cta_link, order_index, status)
VALUES
  (
    'Single Session',
    'in_person',
    '60 Minutes per Session',
    'Ideal for an initial assessment, movement screen, or flexible occasional training in your private home.',
    '["Coach travels directly to your home in Doha", "Full movement & posture assessment", "All resistance equipment provided", "Hands-on technique & biomechanics coaching", "Post-session workout & mobility recommendations"]'::jsonb,
    '[QAR ___ / Session]',
    'Book Single Session',
    '/appointments?package=single-session',
    1,
    'published'
  ),
  (
    '8 Sessions Package',
    'in_person',
    '60 Minutes per Session',
    'Designed to establish consistent strength foundations, correct movement imbalances, and initiate noticeable body recomposition.',
    '["8 in-home 1-on-1 training sessions in Doha", "Comprehensive goal roadmap & body measurements", "Custom workout splits adapted to your schedule", "Equipment brought to your doorstep every session", "Priority recurring weekly time slot reservation"]'::jsonb,
    '[QAR ___]',
    'Select 8 Sessions Package',
    '/appointments?package=8-sessions',
    2,
    'published'
  ),
  (
    '12 Sessions Package',
    'in_person',
    '60 Minutes per Session',
    'Our premier body recomposition and competition posing package. Dedicated to serious physical sculpting, strength peaking, and postural excellence.',
    '["12 in-home 1-on-1 training sessions in Doha", "Full progressive overload periodization plan", "Includes IFBB Elite Pro competition posing (if requested)", "Weekly body composition & measurement tracking", "All specialized training equipment provided", "Guaranteed premium morning or evening time slot", "Flexible rescheduling policy (24 hours notice)"]'::jsonb,
    '[QAR ___]',
    'Select 12 Sessions Package',
    '/appointments?package=12-sessions',
    3,
    'published'
  )
ON CONFLICT DO NOTHING;

-- 5. Testimonials (Doha In-Home Clients)
INSERT INTO public.testimonials (quote, client_name, client_role, rating, avatar_url, page_placement, order_index, status)
VALUES
  (
    'Having Judy come to my home has completely transformed my consistency. I never have to battle West Bay traffic or feel self-conscious in a gym. She brings all the weights, corrects every single rep, and has helped me build real core strength and muscle tone.',
    'Nour A.',
    'Private In-Home Client — West Bay',
    5,
    '/images/avatar-1.jpg',
    'all',
    1,
    'published'
  ),
  (
    'As a busy working mother, training at home was the only realistic option for me. Judy''s 1-on-1 sessions are intense, motivating, and incredibly professional. She tailored every movement to my postpartum recovery, and I feel stronger than ever.',
    'Reem K.',
    'In-Home Strength — The Pearl',
    5,
    '/images/avatar-3.jpg',
    'all',
    2,
    'published'
  ),
  (
    'Judy coached me on both my stage posing and my final competition conditioning. Her eye for symmetry, posture, and detail as an IFBB Elite Pro Athlete gave me total confidence on stage.',
    'Hessa M.',
    'IFBB Posing & Prep — Lusail',
    5,
    '/images/avatar-4.jpg',
    'all',
    3,
    'published'
  ),
  (
    'Training in the privacy of my living room changed everything. No awkward crowded weight rooms, zero commute, and every workout is 100% focused on my goals and pace.',
    'Lina S.',
    'Private Body Sculpting — Al Waab',
    5,
    '/images/team-2.jpg',
    'about',
    4,
    'published'
  ),
  (
    'Her attention to posture and technique is unmatched. My chronic lower back stiffness disappeared within 4 weeks of working on hip hinge and core stability with Judy at home.',
    'Maya T.',
    'Functional Mobility — Doha',
    5,
    '/images/avatar-2.jpg',
    'about',
    5,
    'published'
  )
ON CONFLICT DO NOTHING;

-- 6. Navigation Items
INSERT INTO public.navigation_items (label, href, location, order_index, is_enabled)
VALUES
  ('Home', '/', 'both', 1, true),
  ('Personal Training', '/personal-training', 'both', 2, true),
  ('Packages & Pricing', '/pricing', 'both', 3, true),
  ('About', '/about', 'both', 4, true),
  ('Testimonials', '/testimonials', 'both', 5, true),
  ('Contact', '/contact', 'both', 6, true)
ON CONFLICT DO NOTHING;
