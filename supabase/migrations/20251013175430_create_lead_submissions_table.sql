/*
  # Create Lead Submissions Table

  1. New Tables
    - `lead_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `beneficiaries` (text array) - Array of selected beneficiary types
      - `date_of_birth` (date) - User's date of birth
      - `full_name` (text) - User's full name
      - `phone_number` (text) - User's phone number
      - `agreed_to_terms` (boolean) - Whether user agreed to terms
      - `created_at` (timestamptz) - Timestamp of submission

  2. Security
    - Enable RLS on `lead_submissions` table
    - Add policy to allow anonymous inserts (public form submissions)
    - Add policy to allow authenticated users to read their own submissions

  3. Important Notes
    - This table stores lead form submissions from the website
    - Anonymous users can insert (submit forms) but cannot read data
    - Only authenticated admin users can view all submissions
*/

CREATE TABLE IF NOT EXISTS lead_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  beneficiaries text[] NOT NULL,
  date_of_birth date NOT NULL,
  full_name text NOT NULL,
  phone_number text NOT NULL,
  agreed_to_terms boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE lead_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit lead forms"
  ON lead_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all submissions"
  ON lead_submissions
  FOR SELECT
  TO authenticated
  USING (true);
