"use client"
import { createClient } from "@/utils/supabase/client"
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";


export default function SignIn() {
  
    const router = useRouter();

    const [userEmail, setUserEmail] = useState("");
    const [userPassword, setUserPassword] = useState("");
    const [signInError, setsignInError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const supabase = createClient()

        const { error } = await supabase.auth.signInWithPassword({
            email: userEmail,
            password: userPassword,
        });

        if (error) {
            setsignInError(error.message || "An error occurred during sign in.");
        } else {
            setsignInError("");
            router.push('/')
        }

    }

    
    return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-bl from-gray-50 to-slate-600

    ">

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

            <div className="bg-[rgba(255,255,255,0.09)] bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0 
            shadow-lg rounded-lg p-8 rounded-lg shadow-lg w-full max-w-md border-2 border-white
            
            ml-4 mr-4 lg:ml-0 lg:mr-0
            ">
                <h2 className="text-2xl font-bold mb-6 text-center font-open text-white">Sign In</h2>
                {/* Error message display */}
                {signInError && (
                    <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
                        {signInError}
                    </div>
                )}
                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="email" className="font-open block text-sm font-medium text-white">Email</label>
                        <input
                            type="email" id="email" name="email" required
                            value={userEmail}
                            onChange={(e) => setUserEmail(e.target.value)}
                            className="mt-1 block w-full px-4 py-2 border font-open border-white rounded-md text-white focus:outline-none" />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-open font-medium text-white">Password</label>
                        <input type="password" id="password" name="password" required
                            value={userPassword}
                            onChange={(e) => setUserPassword(e.target.value)}
                            className="mt-1 block w-full px-4 py-2 border border-white font-open rounded-md text-white focus:outline-none" />
                    </div>
                    <button type="submit" className="w-full font-open bg-[rgba(53,53,53,0.13)] bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0 border-white border-2 text-white py-2 rounded-md
                    hover:bg-[rgba(194,194,194,0.25)] duration-300
                    ">Sign In</button>
                </form>

                <p className="mt-6 text-center text-sm text-white">
                    Don't have an account?{' '}
                    <a href="/login/signup" className="text-white hover:underline font-open font-medium">Sign Up</a>
                </p>
            </div>
        </div>
    )
}

