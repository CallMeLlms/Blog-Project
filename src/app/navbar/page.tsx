import Link from "next/link";

export default function NavBar () {
    const items = [
        {name: "Login", href: "../login/signin" },
        {name: "Blogs", href: "../blogs" },
    ];

    // TODO L4TER
    return (
        <nav className="bg-[rgb(138,138,138)] w-full h-16 flex items-center px-6 shadow-md rounded-2xl border-white border-2">
            {/* Logo/Brand */}
            <div className="flex-1">
                <Link href="/" className="text-[rgb(25,167,206)] text-xl font-bold tracking-wide">
                    Blogify
                </Link>
            </div>
            
            {/* Nav Items */}
            <ul className="flex space-x-6">
                {items.map((item, index) => (
                    <li key={index}>
                        <Link
                            className="text-black px-3 py-2 rounded-md font-medium"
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