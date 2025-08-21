

export default function SignIn() {

    
    return (
        <div className="min-h-screen flex items-center justify-center bg-stone-200">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
                <form className="space-y-5">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                        <input type="email" id="email" name="email" required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400" />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                        <input type="password" id="password" name="password" required className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-400" />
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