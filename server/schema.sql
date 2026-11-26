CREATE TABLE IF NOT EXISTS admin_users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS profile (
  id INT PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  full_name VARCHAR(150) NOT NULL,
  headline VARCHAR(255), bio TEXT, avatar_url TEXT, resume_url TEXT,
  skills JSONB DEFAULT '[]'::jsonb, socials JSONB DEFAULT '{}'::jsonb,
  education JSONB DEFAULT '[]'::jsonb, certifications JSONB DEFAULT '[]'::jsonb,
  updated_at TIMESTAMP DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY, title VARCHAR(150) NOT NULL,
  slug VARCHAR(150) UNIQUE NOT NULL, description TEXT NOT NULL,
  tech_stack TEXT[] DEFAULT '{}', image_url TEXT, image_public_id TEXT,
  images JSONB NOT NULL DEFAULT '[]'::jsonb,
  live_url TEXT, github_url TEXT, featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY, sender_name VARCHAR(150) NOT NULL,
  sender_email VARCHAR(255) NOT NULL, subject VARCHAR(255), body TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false, created_at TIMESTAMP DEFAULT NOW()
);
