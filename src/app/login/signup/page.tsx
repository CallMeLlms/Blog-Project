"use client"

import Link from "next/link";
import { useEffect, useState } from "react";
import { createClient } from '@/utils/supabase/client'
import { useRouter } from "next/navigation";

export default function SignUp() {

    const router = useRouter();
    const [userEmail, setUserEmail] = useState("");
    const [userPassword, setUserPassword] = useState("");
    const [userPasswordConfirm, setUserPasswordConfirm] = useState("");

    const [signUpError, setSignUpError] = useState("")

    const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Check for user already existed
        // Add supabase auth or firebase auth for project

        if (userPassword !== userPasswordConfirm) {
            setSignUpError("Passwords do not match");
            return;
        }

        const supabase = createClient()

        const { error } = await supabase.auth.signUp({
            email: userEmail,
            password: userPassword,
        });
        
        if (error) {
            setSignUpError(error.message);
        } else {
            alert("Sign up correct")
            
            setTimeout(() => {
                router.push('/login/signin')
            }, 1000);
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-stone-200">

            
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>

                {/* Error message display */}
                {signUpError && (
                  <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
                    {signUpError}
                  </div>
                )}

                <form className="space-y-5"
                    onSubmit={handleSignUp}
                >
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400"
                            type="email" id="email" name="email" required
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400"
                            type="password" id="password" name="password" required
                            value={userPassword}
                            onChange={(e) => setUserPassword(e.target.value)}
                        />
                    </div>
                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">Confirm Password</label>
                        <input
                            className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400"
                            type="password" id="confirmPassword" name="confirmPassword" required
                            value={userPasswordConfirm}
                            onChange={(e) => setUserPasswordConfirm(e.target.value)}
                        />
                    </div>

                    <button
                        className="w-full bg-stone-700 text-white py-2 rounded-md hover:bg-stone-800 transition-colors font-semibold"
                        type="submit"
                    >Sign Up</button>
                </form>


                <p className="mt-6 text-center text-sm text-gray-600">
                    Already have an account?{' '}
                    <Link href="/login/signin" className="text-stone-700 hover:underline font-medium">Sign In</Link>
                </p>

            </div>
        </div>
    )
}