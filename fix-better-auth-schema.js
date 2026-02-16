const { Pool } = require('pg');
require('dotenv').config({ path: '.env.local' });

const pool = new Pool({
  connectionString: process.env.NEON_DB_URL,
});

async function fixSchema() {
  try {
    console.log('Dropping old tables...');
    await pool.query(`
      DROP TABLE IF EXISTS "verification" CASCADE;
      DROP TABLE IF EXISTS "account" CASCADE;
      DROP TABLE IF EXISTS "session" CASCADE;
      DROP TABLE IF EXISTS "user" CASCADE;
    `);
    console.log('✓ Old tables dropped');

    console.log('Creating Better Auth tables with correct column names...');
    await pool.query(`
      -- Users table (camelCase columns)
      CREATE TABLE "user" (
          id TEXT PRIMARY KEY,
          email TEXT UNIQUE NOT NULL,
          "emailVerified" BOOLEAN DEFAULT FALSE,
          name TEXT,
          image TEXT,
          "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      -- Sessions table
      CREATE TABLE "session" (
          id TEXT PRIMARY KEY,
          "userId" TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
          "expiresAt" TIMESTAMP NOT NULL,
          token TEXT UNIQUE NOT NULL,
          "ipAddress" TEXT,
          "userAgent" TEXT,
          "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      -- Accounts table (for password storage)
      CREATE TABLE "account" (
          id TEXT PRIMARY KEY,
          "userId" TEXT NOT NULL REFERENCES "user"(id) ON DELETE CASCADE,
          "accountId" TEXT NOT NULL,
          "providerId" TEXT NOT NULL,
          password TEXT,
          "accessToken" TEXT,
          "refreshToken" TEXT,
          "expiresAt" TIMESTAMP,
          "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          UNIQUE("providerId", "accountId")
      );

      -- Verification tokens table
      CREATE TABLE "verification" (
          id TEXT PRIMARY KEY,
          identifier TEXT NOT NULL,
          value TEXT NOT NULL,
          "expiresAt" TIMESTAMP NOT NULL,
          "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      -- Create indexes
      CREATE INDEX idx_session_userId ON "session"("userId");
      CREATE INDEX idx_session_token ON "session"(token);
      CREATE INDEX idx_account_userId ON "account"("userId");
      CREATE INDEX idx_verification_identifier ON "verification"(identifier);
    `);
    console.log('✓ Better Auth tables created successfully with camelCase columns');

    await pool.end();
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    await pool.end();
    process.exit(1);
  }
}

fixSchema();
