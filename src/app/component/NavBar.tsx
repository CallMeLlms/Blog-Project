"use client"
import Link from "next/link";
import { Menu } from 'lucide-react';
import { useState } from "react";
import { motion } from "motion/react";

export default function NavBar() {

    const [hamburger, setHamburger] = useState(false);

    const items = [
        { name: "Blog Created", href: "/blogsCreated" },
        { name: "Create Blogs", href: "../blogs" },
        { name: "Login", href: "../login/signin" },
    ];


    // TODO L4TER
    return (
        <motion.nav className={`bg-[rgba(41,41,41,0.32)] w-full flex items-center h-16 px-6 rounded-2xl border-white border-2 shadow-[1px_3px_8px_3px_rgba(0,_0,_0,_0.1)]`}
            initial={{ opacity: 0, y: -10, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{once: true}}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
        >

            {/* Logo/Brand */}
            <div className="flex-1">
                <Link href="/" className="text-white font-regular font-open tracking-wide lg:text-xl sm:text-lg text-sm">
                    Bloggemi
                </Link>
            </div>

            {/* Nav Items */}
            <ul className="hidden md:flex">
                {items.map((item, index) => (
                    <li key={index}>
                        <Link
                            className="text-white font-regular font-open rounded-md lg:text-lg sm:text-lg text-sm px-3 py-2"
                            href={item.href}
                        >
                            {item.name}
                        </Link>
                    </li>
                ))}
            </ul>

            <button
                className="md:hidden"
                onClick={() => {
                    setHamburger(prev => !prev)
                }}
            >
                <Menu color="white" />
            </button>

            {hamburger && (
                <ul className="bg-[rgb(41,41,41)] absolute top-20 flex flex-col gap-1 right-5  rounded-md p-4 border-white border-2 shadow-[1px_3px_8px_3px_rgba(0,_0,_0,_0.1)">
                    {items.map((item, index) => (
                        <li key={index}>
                            <Link
                                className="text-white font-regular font-open rounded-md lg:text-lg sm:text-lg text-sm px-3 py-2"
                                href={item.href}
                            >
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            )
            }


        </motion.nav>
    )
} 