-- 1. Create a custom enum for user roles
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('superadmin', 'admin', 'user');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 2. Create a table for user profiles
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE NOT NULL PRIMARY KEY,
  full_name TEXT,
  mobile TEXT,
  address TEXT,
  role user_role DEFAULT 'user'::user_role,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT profile_name_len CHECK (char_length(full_name) >= 3)
);

-- 3. Create a table for kirtan activities
CREATE TABLE IF NOT EXISTS public.activities (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  date DATE DEFAULT CURRENT_DATE,
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_by UUID REFERENCES auth.users(id)
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activities ENABLE ROW LEVEL SECURITY;

-- 5. Profiles Policies

-- Anyone can view profiles (needed for public display if applicable)
DROP POLICY IF EXISTS "Public profiles are viewable by everyone." ON public.profiles;
CREATE POLICY "Public profiles are viewable by everyone."
  ON public.profiles FOR SELECT
  USING ( true );

DROP POLICY IF EXISTS "Users can insert their own profile." ON public.profiles;
CREATE POLICY "Users can insert their own profile."
  ON public.profiles FOR INSERT
  WITH CHECK ( auth.uid() = id );

DROP POLICY IF EXISTS "Users can update own profile." ON public.profiles;
CREATE POLICY "Users can update own profile."
  ON public.profiles FOR UPDATE
  USING ( auth.uid() = id );

-- 6. Activities Policies
DROP POLICY IF EXISTS "Activities are viewable by everyone." ON public.activities;
CREATE POLICY "Activities are viewable by everyone."
  ON public.activities FOR SELECT
  USING ( true );

DROP POLICY IF EXISTS "Only admins can insert activities." ON public.activities;
CREATE POLICY "Only admins can insert activities."
  ON public.activities FOR INSERT
  WITH CHECK ( 
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND (role = 'admin' OR role = 'superadmin')
    )
  );

DROP POLICY IF EXISTS "Only admins can update/delete activities." ON public.activities;
CREATE POLICY "Only admins can update/delete activities."
  ON public.activities FOR ALL
  USING ( 
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND (role = 'admin' OR role = 'superadmin')
    )
  );

-- 10. Admin Sections
CREATE TYPE admin_section AS ENUM (
  'BIAC', 
  'Daily sankirtan', 
  'Daily mridanga', 
  'Ekadashi kirtan', 
  'Outreach sankirtan'
);

-- Add section column to profiles
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS section admin_section;

-- Update trigger to handle new column if needed (default is null)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', 'user');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
-- 8. Create a table for event invitations
CREATE TABLE IF NOT EXISTS public.invitations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id), -- Optional now
  guest_name TEXT, -- For non-logged in users
  guest_contact TEXT, -- For non-logged in users
  occasion TEXT NOT NULL,
  event_date DATE NOT NULL,
  duration TEXT,
  location_type TEXT, -- Home, Club House, Auditorium
  expected_guests INTEGER,
  age_group TEXT,
  status TEXT DEFAULT 'pending', -- pending, accepted, rejected
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 9. Enable RLS for invitations
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can insert invitations." ON public.invitations;
CREATE POLICY "Anyone can insert invitations."
  ON public.invitations FOR INSERT
  WITH CHECK ( true ); -- Allow public submissions

DROP POLICY IF EXISTS "Users can view their own invitations." ON public.invitations;
CREATE POLICY "Users can view their own invitations."
  ON public.invitations FOR SELECT
  USING ( auth.uid() = user_id );

DROP POLICY IF EXISTS "Admins can view all invitations." ON public.invitations;
CREATE POLICY "Admins can view all invitations."
  ON public.invitations FOR SELECT
  USING ( 
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() 
      AND (
        role = 'superadmin' OR 
        (role = 'admin' AND section = 'Outreach sankirtan')
      )
    )
  );

DROP POLICY IF EXISTS "Admins can update invitations." ON public.invitations;
CREATE POLICY "Admins can update invitations."
  ON public.invitations FOR UPDATE
  USING ( 
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() 
      AND (
        role = 'superadmin' OR 
        (role = 'admin' AND section = 'Outreach sankirtan')
      )
    )
  );
