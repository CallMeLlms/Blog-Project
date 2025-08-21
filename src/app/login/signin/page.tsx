"use client"
import { createClient } from "@/utils/supabase/client"
import { useState } from "react";


export default function SignIn() {

    const [userEmail, setUserEmail] = useState("");
    const [userPassword, setUserPassword] = useState("");

    const handleSubmit = async(e : React.FormEvent) => {
        e.preventDefault();

        const supabase = createClient()

        const { error } = await supabase.auth.signInWithPassword({ 
            email: userEmail,
            password: userPassword, 
        });
        
        if (error) {
            alert(error.message)
        } 

    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-stone-200">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input 
                        type="email" id="email" name="email" required
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)} 
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400" />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input type="password" id="password" name="password" required
                        value={userPassword}
                        onChange={(e) => setUserPassword(e.target.value)} 
                        className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400" />
                    </div>
                    <button type="submit" className="w-full bg-stone-700 text-white py-2 rounded-md hover:bg-stone-800 transition-colors font-semibold">Sign In</button>
                </form>
                <p className="mt-6 text-center text-sm text-gray-600">
                    Don't have an account?{' '}
                    <a href="/login/signup" className="text-stone-700 hover:underline font-medium">Sign Up</a>
                </p>
            </div>
        </div>
    )
}