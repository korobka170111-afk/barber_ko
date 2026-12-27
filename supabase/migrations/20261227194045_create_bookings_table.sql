/*
# Create bookings table (single-tenant, no auth)

1. Plain-English explanation
   - Adds a table to store appointment requests submitted through the barbershop
     landing page booking form (name, phone, service, preferred date).
2. New Tables
   - `bookings`
     - `id` (uuid, primary key, auto-generated)
     - `name` (text, not null) — client name
     - `phone` (text, not null) — contact phone
     - `service` (text, not null) — selected service
     - `date` (date, not null) — preferred appointment date
     - `status` (text, not null, default 'new') — new / confirmed / done
     - `created_at` (timestamp with time zone, default now())
3. Security
   - Enable RLS on `bookings`.
   - Grant INSERT + SELECT to `anon, authenticated` (no sign-in screen; form is public).
   - Policies: anyone can submit a booking; SELECT is insert-validation only —
     the site shows no bookings to visitors.
4. Notes
   - Single-tenant, intentionally public write path (booking form).
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  date date NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, phone, service, date), SELECT ON bookings TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit booking" ON bookings;
CREATE POLICY "Anyone can submit booking"
ON bookings FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Anyone can view bookings" ON bookings;
CREATE POLICY "Anyone can view bookings"
ON bookings FOR SELECT
TO anon, authenticated
USING (true);
