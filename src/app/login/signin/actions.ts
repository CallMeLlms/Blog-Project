"use server";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

// 1. Define the proper state type
export type LoginState = {
  message?: string;   // <-- add this
  success?: boolean;
};

// fucking typescript bitching

// 2. Initial state
export const initialState: LoginState = { message: "" };

// 3. Server action
export async function login(
  prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return { message: "Could not authenticate user. Please check your credentials." };
  }

  const user = data.user;

  await supabase.from("public_session_table").update({ active: false }).eq("user_id", user.id);

  const { error: sessionError } = await supabase
    .from("public_session_table")
    .insert({ user_id: user.id });

  if (sessionError) {
    console.error("Failed to create custom session:", sessionError);
    await supabase.auth.signOut();
    return { message: "Server error: Could not create user session." };
  }

  // Success → redirect
  redirect("/");
}
