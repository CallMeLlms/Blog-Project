"use client"

import Link from "next/link";
import { Menu } from 'lucide-react';
import { useState } from "react";


export default function NavBar() {
    const [isOpen, setIsOpen] = useState(false);


    const items = [
        { name: "Blog Created", href: "../blogs/blogsCreated" },
        { name: "Create Blogs", href: "../blogs" },
        { name: "Login", href: "../login/signin" },
    ];

    // TODO L4TER
    return (
        <nav className="bg-[rgba(41,41,41,0.32)] w-full h-16 flex items-center px-6 shadow-md rounded-2xl border-white border-2 shadow-[1px_3px_8px_3px_rgba(0,_0,_0,_0.1)]">
            {/* Logo/Brand */}
            <div className="flex-1">
                <Link href="/" className="text-white font-regular font-open tracking-wide lg:text-xl sm:text-lg text-sm">
                    BloggyAI
                </Link>
            </div>

            {/* Nav Items */}
            <ul className="sm:flex">
                {items.map((item, index) => (
                    <li key={index}>
                        <Link
                            className="text-white font-regular font-open px-3 py-2 rounded-md lg:text-lg sm:text-lg text-sm"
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