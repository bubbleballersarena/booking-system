CREATE TABLE IF NOT EXISTS hero_images (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  url TEXT NOT NULL,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS memories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('image', 'video')),
  url TEXT NOT NULL,
  caption TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS booking_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  price_per_hour INTEGER DEFAULT 1500,
  opening_time TEXT DEFAULT '10:00',
  closing_time TEXT DEFAULT '22:00',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS booked_slots (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_date DATE NOT NULL,
  start_time TEXT NOT NULL,
  end_time TEXT NOT NULL,
  customer_name TEXT,
  customer_phone TEXT,
  customer_email TEXT,
  status TEXT DEFAULT 'confirmed' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS team_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  team_name TEXT NOT NULL,
  contact_name TEXT NOT NULL,
  contact_phone TEXT NOT NULL,
  contact_email TEXT,
  players_needed INTEGER NOT NULL,
  preferred_date DATE,
  preferred_time TEXT,
  message TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO booking_settings (price_per_hour, opening_time, closing_time) 
VALUES (1500, '10:00', '22:00')
ON CONFLICT DO NOTHING;

INSERT INTO hero_images (url, display_order) VALUES
('https://storage.googleapis.com/tempo-image-previews/user_34XwgBOQoGpbDCtcJSTz7mDzGo3-1761377764201-IMG-20251024-WA0007.jpg', 1),
('https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=1200&q=80', 2),
('https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&q=80', 3);

INSERT INTO memories (type, url, caption) VALUES
('image', 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600&q=80', 'Epic slide tackle!'),
('video', 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80', 'Match highlights');
