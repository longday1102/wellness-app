-- Add email and full_name columns to users table
ALTER TABLE users 
ADD COLUMN email VARCHAR(255) UNIQUE,
ADD COLUMN full_name VARCHAR(255);

-- Create index on email for faster lookups
CREATE INDEX idx_users_email ON users(email); 