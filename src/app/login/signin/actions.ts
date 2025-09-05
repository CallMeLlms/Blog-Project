"use server";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";


export async function login (prevState: any, formData: FormData) {

    const email = formData.get('email') as string;
    // FIX 1: Get 'password' from formData, not 'email'
    const password = formData.get('password') as string;
    const supabase = await createClient()

    const {data, error} = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    // FIX 2: Corrected the error handling logic
    if (error || !data.user) {
        return { message: "Could not authenticate user. Please check your credentials." }
    }

    // The check above guarantees 'data.user' exists, so we can proceed.
    const user = data.user

    await supabase
        .from('public_session_table')
        .update({ active: false })
        .eq('user_id', user.id);

    const { error: sessionError } = await supabase
        .from('public_session_table')
        .insert({ user_id: user.id });

    if (sessionError) {
        console.error("Failed to create custom session:", sessionError);
        await supabase.auth.signOut();
        return { message: 'Server error: Could not create user session.' };
    }

    // On success, redirect.
    redirect('/');
    
}

