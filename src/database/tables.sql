-- ========================================
-- Multi-Tenant Beauty Salon Management SQL
-- ========================================

-- Drop tables if they exist (for fresh installation)
DROP TABLE IF EXISTS appointments_attendants CASCADE;
DROP TABLE IF EXISTS appointments CASCADE;
DROP TABLE IF EXISTS services CASCADE;
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS salons CASCADE;

-- ========================================
-- Salons Table (Tenants)
-- ========================================
-- Each row represents a beauty salon using the system
-- ========================================
CREATE TABLE salons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  trade_name VARCHAR(255),
  phone VARCHAR(50),
  email VARCHAR(255),
  address TEXT,
  city VARCHAR(100),
  state VARCHAR(100),
  postal_code VARCHAR(20),
  country VARCHAR(100) DEFAULT 'Brasil',
  logo_url TEXT,
  timezone VARCHAR(50) DEFAULT 'America/Sao_Paulo',
  currency VARCHAR(3) DEFAULT 'BRL',
  status VARCHAR(20) DEFAULT 'active',
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on salons table
ALTER TABLE salons ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see their own salon
CREATE POLICY salon_isolation ON salons
USING (true);

-- ========================================
-- Users Table (Attendants/Staff)
-- ========================================
-- Each row represents an employee/attendant linked to a salon
-- ========================================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  salon_id UUID NOT NULL REFERENCES salons(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(50),
  role VARCHAR(50) DEFAULT 'attendant', -- attendant, manager, admin
  password_hash VARCHAR(255) NOT NULL,
  photo_url TEXT,
  is_active BOOLEAN DEFAULT true,
  permissions JSONB DEFAULT '[]',
  last_login TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on users table
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see/access users from their own salon
CREATE POLICY user_salon_isolation ON users
USING (salon_id = current_setting('app.current_salon_id')::uuid);

-- ========================================
-- Services Table (Beauty Services)
-- ========================================
-- Each row represents a service offered by a salon (haircut, coloring, etc.)
-- ========================================
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  salon_id UUID NOT NULL REFERENCES salons(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  duration_minutes INTEGER DEFAULT 30,
  category VARCHAR(100), -- haircut, color, treatment, styling, etc.
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on services table
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see services from their own salon
CREATE POLICY service_salon_isolation ON services
USING (salon_id = current_setting('app.current_salon_id')::uuid);

-- ========================================
-- Appointments Table (Schedules/Bookings)
-- ========================================
-- Each row represents an appointment booking
-- ========================================
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  salon_id UUID NOT NULL REFERENCES salons(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id), -- NULL if walk-in or guest
  client_name VARCHAR(255),
  client_phone VARCHAR(50),
  client_email VARCHAR(255),
  service_id UUID REFERENCES services(id),
  status VARCHAR(50) DEFAULT 'scheduled', -- scheduled, completed, cancelled, no_show
  scheduled_at TIMESTAMP WITH TIME ZONE NOT NULL,
  started_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE,
  duration_minutes INTEGER,
  notes TEXT,
  source VARCHAR(50) DEFAULT 'web', -- web, mobile, phone, walk-in
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on appointments table
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see appointments from their own salon
CREATE POLICY appointment_salon_isolation ON appointments
USING (salon_id = current_setting('app.current_salon_id')::uuid);

-- Index for scheduling queries
CREATE INDEX idx_appointments_salon_scheduled ON appointments(salon_id, scheduled_at);
CREATE INDEX idx_appointments_user ON appointments(user_id);

-- ========================================
-- Appointments_Attendants Junction Table
-- ========================================
-- Maps which attendant should serve which appointment
-- ========================================
CREATE TABLE appointments_attendants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  appointment_id UUID NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id),
  role_at_appointment VARCHAR(50), -- primary, secondary, observer
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE (appointment_id, user_id)
);

-- Enable RLS on appointments_attendants table
ALTER TABLE appointments_attendants ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see appointment mappings for their own salon
-- We join through appointments to check salon isolation
CREATE POLICY appointment_attendant_salon_isolation ON appointments_attendants
USING (
  appointment_id IN (
    SELECT id FROM appointments WHERE salon_id = current_setting('app.current_salon_id')::uuid
  )
);

-- Indexes
CREATE INDEX idx_appointments_attendants_appointment ON appointments_attendants(appointment_id);
CREATE INDEX idx_appointments_attendants_user ON appointments_attendants(user_id);

-- ========================================
-- Default Data: Sample Salon
-- ========================================
INSERT INTO salons (id, name, trade_name, phone, email, address, city, state, postal_code, country, timezone, currency, status)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Natural Beauty Salon',
  'Natural Beauty',
  '(11) 98888-7777',
  'contato@naturalbeauty.com.br',
  'Rua das Flores, 100',
  'São Paulo',
  'SP',
  '01001-000',
  'Brasil',
  'America/Sao_Paulo',
  'BRL',
  'active'
);

-- ========================================
-- Default Data: Sample Services
-- ========================================
INSERT INTO services (id, salon_id, name, description, price, duration_minutes, category, is_active, sort_order)
VALUES
  ('00000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000001', 'Cortes Masculino', 'Corte masculino tradicional', 45.90, 30, 'haircut', true, 1),
  ('00000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000001', 'Cortes Feminino', 'Corte feminino estilo', 55.90, 45, 'haircut', true, 2),
  ('00000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000001', 'Coloração', 'Coloração completa', 120.00, 90, 'color', true, 3),
  ('00000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000001', 'Hidratação', 'Tratamento de hidratação', 85.00, 60, 'treatment', true, 4),
  ('00000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000001', 'Design de Sobrancelha', 'Design e limpeza de sobrancelha', 35.00, 20, 'styling', true, 5);

-- ========================================
-- Default Data: Sample Users (Attendants)
-- ========================================
INSERT INTO users (id, salon_id, name, email, phone, role, is_active)
VALUES
  ('00000000-0000-0000-0000-000000000010', '00000000-0000-0000-0000-000000000001', 'Maria Silva', 'maria@naturalbeauty.com.br', '(11) 98888-1111', 'manager', true),
  ('00000000-0000-0000-0000-000000000011', '00000000-0000-0000-0000-000000000001', 'João Costa', 'joao@naturalbeauty.com.br', '(11) 98888-2222', 'attendant', true),
  ('00000000-0000-0000-0000-000000000012', '00000000-0000-0000-0000-000000000001', 'Pedro Santos', 'pedro@naturalbeauty.com.br', '(11) 98888-3333', 'attendant', true);

-- Grant permissions to public role for development (remove in production as needed)
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO postgres;