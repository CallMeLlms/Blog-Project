"use client"

import { useState } from "react"
import NavBar from "../navbar/page"
import ModalGenerate from "../component/ModalGenerate";




{/*
    TODO
    
    ENHANCE WITH AI BTN,
    Add Text Area format

    Add a fuction where it can add H1 document or p
    Add Restriction

    Modal Display to popup when generating a blog, with confirm btn.
    
    This ia a blog idea maker!!

*/}

{/* AI input field instructions */}

// CREATE BLOGS MANY COMPONENTS????
export default function Blogs() {
    const [blogTitle, setBlogTitle] = useState("");
    const [blogContent, setBlogContent] = useState("");
    const [aiBlogInstructions, setAiBlogInstructions] = useState("");
    
    const [displayModal, setDisplayModal] = useState(false);

    const [generateRespond, setGenerateRespond] = useState<string | null>(null);


    const handlePrompt = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        try {
            const response = await fetch('/api/ai', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt: {
                        title: blogTitle,
                        content: blogContent,
                        blogInstructions: aiBlogInstructions
                    }
                })
            });

            const data = await response.json();

            if (response.ok) {
                console.log("Ai respond ", data.output);
                setGenerateRespond(data.output);
                setDisplayModal(true); // Show modal when response is ready
            } else {
                console.error("error", data.error);
            }
        } catch (err) {
            console.error("Network error", err)
        }

    }


    return (
        <section className="relative">

            <div className="sticky">
                <NavBar />
            </div>

            <ModalGenerate
                aiRespond={generateRespond}
                isOpen={displayModal}
                onClose={() => setDisplayModal(false)}
            />
            <div className="bg-stone-200 min-h-screen w-full flex justify-center items-center">
                <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-2xl">
                    <h1 className="text-3xl font-bold text-center mb-6 text-stone-800">Generate your blog</h1>
                    <form className="space-y-6"
                        onSubmit={handlePrompt}

                    >
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-stone-700 mb-2">
                                Blog Title
                            </label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                placeholder="Enter your blog title"
                                className="w-full px-4 py-2 border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-500 transition-all duration-300"
                                value={blogTitle}
                                onChange={(e) => setBlogTitle(e.target.value)}
                            />
                        </div>

                        <div>
                            <label htmlFor="content" className="block text-sm font-medium text-stone-700 mb-2">
                                Blog Content
                            </label>
                            <textarea
                                id="content"
                                name="content"
                                rows={6}
                                placeholder="Write your blog post here..."
                                className="w-full px-4 py-2 border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-500 transition-all duration-300 resize-y"
                                value={blogContent}
                                onChange={(e) => setBlogContent(e.target.value)}
                            ></textarea>
                        </div>

                        <div className="flex w-full justify-end mt-2 flex-col">

                            <p className="text-2xl">Ai instructions</p>
                            <div className="flex flex-col gap-4">
                                <textarea
                                    className="w-full px-4 py-2 border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-stone-500 transition-all duration-300 resize-y"
                                    id="blogInstructions"
                                    name="blogInstructions"
                                    value={aiBlogInstructions}
                                    onChange={(e) => setAiBlogInstructions(e.target.value)}
                                >
                                </textarea>


                                <button
                                    type="submit"
                                    className="bg-stone-800 text-white px-6 py-2 rounded-md hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2 transition-all duration-300"
                                >
                                    Create Blog
                                </button>

                            </div>
                        </div>
                    </form>



                    {/* {generateRespond && <><p>{generateRespond}</p></>} */}
                    

                </div>
            </div>
        </section>
    )
}