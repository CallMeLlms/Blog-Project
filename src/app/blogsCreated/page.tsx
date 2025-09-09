"use client"

import NavBar from "@/app/component/NavBar"
import CardDisplay from "@/app/component/CardDisplay"
import { createClient } from "@/utils/supabase/client";
import { useEffect, useState } from "react";
import ModalSelectBlog from "../component/ModalSelectBlog";

export type SectionTypes = {
    heading: string;
    content: string;
};

export type BlogDataTypes = {
    id: number;
    created_at?: string;
    user_blog_creator: string;
    title: string;
    introduction: string;
    sections: SectionTypes[]; 
    conclusion: string;       
};


export default function BlogsCreated() {

    // Change later
    const [blogData, setBlogData] = useState<BlogDataTypes[]>([]);
    const [selectedBlog, setSelectedBlog] = useState<BlogDataTypes | null>(null);

    const [isOpen, setIsOpen] = useState(false);


    useEffect(() => {
        const retrieveBlogData = async () => {
            const supabase = createClient();

            try {
                const { data, error: dbError } = await supabase
                    .from('blog_table')
                    .select('*')

                if (dbError) {
                    throw dbError
                }

                // console.log(data)
                setBlogData(data || [])
            } catch (err) {
                console.error("Erroe fetching ()" + err)
            } 
        }
        retrieveBlogData();
    }, [])


    return (
        <div className="h-screen w-screen bg-gradient-to-bl from-gray-50 to-slate-600 relative">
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

            <div className="absolute left-1/2 top-4 transform -translate-x-1/2 z-50 w-full max-w-4xl px-4">
                <NavBar />
            </div>


            {/* BLOG DISPLAY MODAL */}
            <ModalSelectBlog
                isOpen={isOpen}
                blogData={selectedBlog}
                onClose={() => setIsOpen(false)}
            />

            <section className="Content relative overflow-y-auto h-screen pt-46">
                <div className="inline-block">
                    <div className="flex flex-row gap-6 flex-wrap justify-evenly p-2 grow-1">


                        {blogData.map((blogPost : BlogDataTypes, i : number) => (
                            <div
                                key={i}
                                onClick={() => {
                                    setSelectedBlog(blogPost)
                                    setIsOpen(true)
                                }}
                            >
                                <CardDisplay blogData={blogPost} key={i}
                                />
                                
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}