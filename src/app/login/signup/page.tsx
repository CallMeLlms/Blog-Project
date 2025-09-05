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

        if (userPassword !== userPasswordConfirm) {
            setSignUpError("Passwords do not match");
            return;
        }

        const supabase = createClient()

        const { error, data } = await supabase.auth.signUp({
            email: userEmail,
            password: userPassword,
        });

        const user = data.user;
        const session = data.session;

        if (user && session) {
            const { error: sessionError } = await supabase
                .from('public_session_table')
                .insert([
                    {
                        user_id: user.id,
                    }
                ])
            if (sessionError) {
                console.error("Session insert failed" + sessionError.message)
            }
        }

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
        <div className="min-h-screen flex items-center justify-center  bg-gradient-to-bl from-gray-50 to-slate-600">

            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    backgroundImage: `
                repeating-linear-gradient(0deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
                repeating-linear-gradient(90deg, transparent, transparent 19px, rgba(75, 85, 99, 0.08) 19px, rgba(75, 85, 99, 0.08) 20px, transparent 20px, transparent 39px, rgba(75, 85, 99, 0.08) 39px, rgba(75, 85, 99, 0.08) 40px),
                radial-gradient(circle at 20px 20px, rgba(55, 65, 81, 0.12) 2px, transparent 2px),
                radial-gradient(circle at 40px 40px, rgba(55, 65, 81, 0.12) 2px, transparent 2px)
            `,
                    backgroundSize: '40px 40px, 40px 40px, 40px 40px, 40px 40px',
                }}
            />

            <div className="bg-[rgba(255,255,255,0.09)] bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0 shadow-lg rounded-lg p-8 w-full max-w-md border-2 border-white
            
            ml-4 mr-4 lg:ml-0 lg:mr-0
            ">
                <h2 className="text-2xl font-bold mb-6 text-center font-open text-white">Sign Up</h2>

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
                        <label htmlFor="email" className="font-open block text-sm font-medium text-white">Email</label>
                        <input
                            className="mt-1 block w-full px-4 py-2 border font-open border-white rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400 bg-transparent text-white"
                            type="email" id="email" name="email" required
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="font-open block text-sm font-medium text-white">Password</label>
                        <input
                            className="mt-1 block w-full px-4 py-2 border font-open border-white rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400 bg-transparent text-white"
                            type="password" id="password" name="password" required
                            value={userPassword}
                            onChange={(e) => setUserPassword(e.target.value)}
                        />
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="font-open block text-sm font-medium text-white">Confirm Password</label>
                        <input
                            className="mt-1 block w-full px-4 py-2 border font-open border-white rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400 bg-transparent text-white"
                            type="password" id="confirmPassword" name="confirmPassword" required
                            value={userPasswordConfirm}
                            onChange={(e) => setUserPasswordConfirm(e.target.value)}
                        />
                    </div>

                    <button
                        className="w-full font-open bg-[rgba(119,119,119,0.25)] bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0 border-white border-2 text-white py-2 rounded-md hover:bg-[rgba(194,194,194,0.25)] duration-300"
                        type="submit"
                    >Sign Up</button>
                </form>

                <div className="flex flex-col justify-center">
                    <p className="mt-6 text-sm text-white">
                        Already have a account? 
                        
                    </p>
                    <Link href="/login/signin" className="text-white hover:underline font-open font-medium"> Sign In</Link>

                </div>
            </div>
        </div>
    )
}