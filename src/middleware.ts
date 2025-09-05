import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function middleware(req: NextRequest) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // If no user is authenticated via Supabase cookie, no action is needed here.
    if (!user) {
        return NextResponse.next();
    }

    // Check the custom session table.
    const { data: session } = await supabase
        .from("public_session_table")
        .select("expires_at")
        .eq("user_id", user.id)
        .eq("active", true)
        .single();

    const isExpired = !session || new Date(session.expires_at).getTime() <= Date.now();

    if (isExpired) {
        // If the custom session is expired or not found, sign out and redirect.
        await supabase.auth.signOut();
        const redirectUrl = req.nextUrl.clone();
        // redirectUrl.pathname = '/login'; // Or your login page
        redirectUrl.searchParams.set('message', 'Your session has expired. Please log in again.');
        return NextResponse.redirect(redirectUrl);
    }

    // If the session is valid, continue.
    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - /login (to avoid redirect loops)
         */
        "/((?!_next/static|_next/image|favicon.ico|login).*)",
    ],
};
