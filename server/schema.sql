CREATE DATABASE traveloop;

\c traveloop;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE trips (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  start_date DATE,
  end_date DATE,
  total_budget NUMERIC(12,2) DEFAULT 0,
  traveler_count INTEGER DEFAULT 1,
  travel_style VARCHAR(50) DEFAULT 'balanced',
  share_token VARCHAR(100) UNIQUE DEFAULT md5(random()::text),
  is_public BOOLEAN DEFAULT FALSE,
  raw_itinerary JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE stops (
  id SERIAL PRIMARY KEY,
  trip_id INTEGER REFERENCES trips(id) ON DELETE CASCADE,
  city VARCHAR(100) NOT NULL,
  country VARCHAR(100),
  arrival_date DATE,
  departure_date DATE,
  days INTEGER DEFAULT 1,
  estimated_stay_cost NUMERIC(10,2) DEFAULT 0,
  estimated_food_cost NUMERIC(10,2) DEFAULT 0,
  order_index INTEGER DEFAULT 0
);

CREATE TABLE activities (
  id SERIAL PRIMARY KEY,
  stop_id INTEGER REFERENCES stops(id) ON DELETE CASCADE,
  name VARCHAR(200) NOT NULL,
  category VARCHAR(50),
  cost NUMERIC(8,2) DEFAULT 0,
  duration_hours NUMERIC(4,1) DEFAULT 1,
  time_of_day VARCHAR(20)
);

CREATE TABLE budget_breakdown (
  id SERIAL PRIMARY KEY,
  trip_id INTEGER REFERENCES trips(id) ON DELETE CASCADE,
  transport NUMERIC(10,2) DEFAULT 0,
  accommodation NUMERIC(10,2) DEFAULT 0,
  activities NUMERIC(10,2) DEFAULT 0,
  food NUMERIC(10,2) DEFAULT 0,
  miscellaneous NUMERIC(10,2) DEFAULT 0,
  total NUMERIC(12,2) DEFAULT 0
);

CREATE TABLE agencies (
  id SERIAL PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  region VARCHAR(100),
  specialization VARCHAR(100),
  rating NUMERIC(2,1) DEFAULT 4.0,
  review_count INTEGER DEFAULT 0,
  markup_percent INTEGER DEFAULT 10,
  contact_email VARCHAR(150),
  contact_phone VARCHAR(20),
  handles TEXT DEFAULT 'Flights, Hotels, Transport, Activities',
  logo_url TEXT,
  verified BOOLEAN DEFAULT TRUE
);

CREATE TABLE agency_quotes (
  id SERIAL PRIMARY KEY,
  trip_id INTEGER REFERENCES trips(id) ON DELETE CASCADE,
  agency_id INTEGER REFERENCES agencies(id),
  transport_cost NUMERIC(10,2) DEFAULT 0,
  hotel_cost NUMERIC(10,2) DEFAULT 0,
  transport_local_cost NUMERIC(10,2) DEFAULT 0,
  activity_cost NUMERIC(10,2) DEFAULT 0,
  agency_fee NUMERIC(10,2) DEFAULT 0,
  total_quote NUMERIC(12,2) DEFAULT 0,
  status VARCHAR(20) DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Seed agencies with mock data
INSERT INTO agencies (name, region, specialization, rating, review_count, markup_percent, contact_email, contact_phone, handles) VALUES
('Sharma Travels Pvt. Ltd.', 'North India', 'Rajasthan & Heritage Tours', 4.7, 142, 10, 'info@sharmatravels.com', '+91-9876543210', 'Flights, Hotels, Tempo Traveller, Activities, Guides'),
('SunTours International', 'Pan India', 'Family & Group Packages', 4.5, 98, 12, 'book@suntours.in', '+91-9123456789', 'Flights, Hotels, Buses, Activities'),
('WanderLust Adventures', 'South India & Goa', 'Adventure & Beach Tours', 4.8, 203, 8, 'hello@wanderlust.co', '+91-9988776655', 'Flights, Beach Resorts, Water Sports, Local Tours'),
('Royal Routes', 'Rajasthan & Gujarat', 'Luxury & Heritage', 4.6, 67, 15, 'luxury@royalroutes.com', '+91-8877665544', 'Private Jets, Heritage Hotels, Chauffeur, VIP Activities'),
('Budget Bees Travel', 'Pan India', 'Budget Backpacker', 4.3, 310, 6, 'go@budgetbees.in', '+91-7766554433', 'Trains, Hostels, Local Transport, Group Activities'),
('Himalayan Paths', 'North East & Himalayas', 'Trek & Mountain Tours', 4.9, 89, 9, 'trek@himalayapaths.com', '+91-9654321087', 'Flights, Camps, Trek Guides, Permits, Equipment');
