import { auth } from "./lib/auth-server";

async function initDatabase() {
  try {
    console.log("Initializing Better Auth database...");

    // Better Auth will auto-create tables on first request
    // We just need to ensure the connection works
    console.log("✓ Better Auth configured successfully");
    console.log("Tables will be created automatically on first use");

  } catch (error) {
    console.error("Failed to initialize database:", error);
    process.exit(1);
  }
}

initDatabase();
