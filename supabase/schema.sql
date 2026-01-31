CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'processing', 'completed', 'cancelled')),

  -- Kategorie
  category TEXT NOT NULL,
  subcategory TEXT,
  authority_type TEXT,
  authority_name TEXT,
  authority_city TEXT,
  authority_state TEXT,
  case_reference TEXT,
  role_in_case TEXT,
  description TEXT,

  -- DSGVO-spezifisch
  dsgvo_data_requests TEXT[],

  -- Mandant
  salutation TEXT,
  title TEXT,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  birth_date DATE NOT NULL,
  birth_place TEXT,
  street TEXT NOT NULL,
  postal_code TEXT NOT NULL,
  city TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  nationality TEXT,

  -- Rechtliches
  privacy_accepted BOOLEAN DEFAULT FALSE,
  mandate_accepted BOOLEAN DEFAULT FALSE,
  power_of_attorney_accepted BOOLEAN DEFAULT FALSE,
  withdrawal_waiver_accepted BOOLEAN DEFAULT FALSE,

  -- Zahlung
  stripe_session_id TEXT,
  stripe_payment_intent TEXT,
  amount_paid INTEGER,
  paid_at TIMESTAMPTZ,

  -- Dokumente
  document_generated BOOLEAN DEFAULT FALSE,
  document_sent_at TIMESTAMPTZ
);

-- Indexes
CREATE INDEX idx_orders_order_number ON orders(order_number);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_email ON orders(email);
