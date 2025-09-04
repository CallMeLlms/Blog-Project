import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function sessionMiddleware(req: NextRequest) {

    const supabase = await createClient();

    const { data, error } = await supabase.auth.getUser();

    const user = data?.user;
    const res = NextResponse.next();

    if (!user) {
        res.headers.set("X-Session-Expired", "true")
        return res
    }

    const {data: session} = await supabase 
        .from("public_session_table")
        .select("expires_at")
        .eq("user_id", user.id)
        .eq("active", true)
        .single()

    if (!session) {
        res.headers.set("X-Session-Expired", "true")
    } else {
        const expiresAt = new Date(session.expires_at).getTime();
        const now = Date.now()
     
        if (expiresAt <= now) {
            res.headers.set("X-Session-Expired", "true")
        } else {
            res.headers.set("X-Session-Expired", "false")
        }
    }

    return res
}
