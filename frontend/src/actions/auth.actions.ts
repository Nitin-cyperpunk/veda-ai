"use server";

import { AuthError } from "next-auth";

import { signIn, signOut } from "@/auth";

export async function signInWithGoogle(callbackUrl = "/") {
  try {
    await signIn("google", { redirectTo: callbackUrl });
  } catch (error) {
    if (error instanceof AuthError) {
      throw new Error(error.message);
    }

    throw error;
  }
}

export async function signOutUser(callbackUrl = "/") {
  await signOut({ redirectTo: callbackUrl });
}
