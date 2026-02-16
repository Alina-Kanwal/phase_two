import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3001",
});

export async function getSession() {
  try {
    const session = await authClient.getSession();
    return session.data;
  } catch (error) {
    return null;
  }
}

export async function signUp(email: string, password: string, name: string) {
  return await authClient.signUp.email({
    email,
    password,
    name,
  });
}

export async function signIn(email: string, password: string) {
  return await authClient.signIn.email({
    email,
    password,
  });
}

export async function signOut() {
  return await authClient.signOut();
}
