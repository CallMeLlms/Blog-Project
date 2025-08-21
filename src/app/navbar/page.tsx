import Link from "next/link";

export default function NavBar () {
    const items = [
        {name: "Login", href: "../login/signin" },
        {name: "Blogs", href: "../blogs" },
    ];

    // TODO L4TER
    return (
        <nav className="bg-stone-700 w-full h-16 flex items-center px-6 shadow-md">
            {/* Logo/Brand */}
            <div className="flex-1">
                <Link href="/" className="text-white text-xl font-bold tracking-wide hover:text-stone-300 transition-colors">
                    Blogify
                </Link>
            </div>
            
            {/* Nav Items */}
            <ul className="flex space-x-6">
                {items.map((item, index) => (
                    <li key={index}>
                        <Link
                            className="text-white px-3 py-2 rounded-md hover:bg-stone-600 hover:text-stone-200 transition-colors font-medium"
                            href={item.href}
                        >
                            {item.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    )
} 