"use client"

import { useEffect, useState } from "react"
import NavBar from "../component/NavBar"
import ModalGenerate from "../component/ModalGenerate";
import { ArrowRight } from 'lucide-react';
import { X } from 'lucide-react';
import AdditionalBlogSteps from "../component/AdditionalBlogSteps";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import CheckLoginModal from "../component/CheckLogin";
import Loader from "../component/Loader";

type SectionTypes = {
    heading: string,
    content: string
}

type AiRespond = {
    title: string,
    introduction: string,
    sections: SectionTypes[],
    conclusion: string,
}

export default function Blogs() {

    const [blogLoading, setBlogLoading] = useState(false);

    const [blogTitle, setBlogTitle] = useState("");

    const [displayModal, setDisplayModal] = useState(false);

    const [generateRespond, setGenerateRespond] = useState<AiRespond | null>(null);

    const [filterCategory, setFilterCategory] = useState(["General", "Techy", "Business", "Emotional",]);

    const [categoryItems, setCategoryItems] = useState<string[]>([]);

    // NEXT STEP PAGE LOGIC
    const [nextStep, setNextStep] = useState<boolean>(false);

    // Return instructions
    const [aiInstructions, setAiBlogInstructions] = useState<string>("");

    const [blogAdditionalContent, setBlogAdditionalContent] = useState<string>("");

    // FORMATTED RESPOND 
    const [introductionFormatted, setIntroductionFormatted] = useState("");

    const [conclusionFormatted, setConclusionFormatted] = useState("");

    const [sectionFormatted, setSectionFormatted] = useState<SectionTypes[]>([]);



    // PASS THIS TO CREATE MODAL
    const [isUserLogin, setIsUserLogin] = useState(false);


    const handleCheckUser = async () => {
        const supabase = createClient();

        const { data: { session } } = await supabase.auth.getSession()

        if (!session) {
            setIsUserLogin(true);
            console.log("user not logged in")
        } else {
            setIsUserLogin(false);
            console.log(`user Login`)
            setNextStep(true);
        }
    }

    const handleSaveBlog = async (): Promise<void> => {
        const supabase = createClient();

        const { data: { user } } = await supabase.auth.getUser();

        // save to supabase
        if (user && blogTitle && introductionFormatted && sectionFormatted && conclusionFormatted) {
            const { data, error } = await supabase
                .from('blog_table')
                .insert([
                    {
                        title: blogTitle,
                        introduction: introductionFormatted,
                        sections: sectionFormatted,
                        conclusion: conclusionFormatted,
                    },
                ])
                .select();

            if (error) {
                console.error("error saving blog", error)
                alert("")
            } else {
                console.log("Blog Saved successfully")
                setTimeout(() => {
                    alert("Blog Saved")
                    setDisplayModal(false)
                }, 1000)
            }
        } else {
            alert("Blog Title Required")
        }
    }

    // Handle add contents, i think this should probably a component
    const handleCategory = (index: number) => {
        const category = filterCategory[index];
        setCategoryItems(prev => [...prev, category])
        setFilterCategory(prev => prev.filter((_, i) => i !== index));
    };

    const handleRemoveCategory = (index: number) => {
        const category = categoryItems[index];
        setFilterCategory(prev => [...prev, category])
        setCategoryItems(prev => prev.filter((_, i) => i !== index))
    }

    const handlePrompt = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();

        setBlogLoading(true)


        try {
            // Generate ai respond
            const response = await fetch('/api/ai', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    prompt: {
                        title: blogTitle,
                        content: categoryItems,
                        additionalBlogContent: blogAdditionalContent,
                        aiInstructions: aiInstructions,
                    }
                })
            });

            const data = await response.json();


            if (response.ok) {
                // console.log("Ai respond ", data);
                setGenerateRespond(data.output);
                setDisplayModal(true); // Show modal when response is ready
            } else {
                console.error("error", data.error);
            }
        } catch (err) {
            console.error("Network error", err)
        } finally {
            setBlogLoading(false)
        }

    }


    return (
        <section className="bg-gradient-to-bl from-gray-50 to-slate-600 relative">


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

            <CheckLoginModal
                isOpen={isUserLogin}
                onClose={() => setIsUserLogin(false)}
            />

            <Loader
                loading={blogLoading}
            />

            <ModalGenerate
                aiRespond={generateRespond}
                isOpen={displayModal}
                onClose={() => setDisplayModal(false)}
                onSave={handleSaveBlog}

                formattedRespond={(res: AiRespond) => {
                    setConclusionFormatted(res.conclusion)
                    setIntroductionFormatted(res.introduction)
                    setSectionFormatted(res.sections)
                }}
            />



            <div className=" min-h-screen w-full flex justify-center items-center">

                <div className="bg-[rgba(255,255,255,0.09)] bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0 shadow-lg rounded-lg 
                p-8 w-[500px] max-w-2xl border-2 border-white mt-12 ml-4 mr-4 lg:mt-0 lg:ml-0 lg:mr-0
                ">
                    <h1 className=" text-center mb-6 text-white font-open
                    
                    text-2xl
                    sm:text-2xl
                    lg:text-4xl
                    
                    ">Generate your blog</h1>

                    {/* Is both true? */}

                    {nextStep ? (<>
                        <AdditionalBlogSteps
                            setNextStep={setNextStep}
                            aiInstructions={aiInstructions}
                            setAiBlogInstructions={setAiBlogInstructions}
                            blogAdditionalContent={blogAdditionalContent}
                            setBlogAdditionalContent={setBlogAdditionalContent}
                            handlePrompt={handlePrompt}

                        /></>) : (<>

                            <form className="space-y-6"
                                onSubmit={handlePrompt}

                            >
                                <div>
                                    <label htmlFor="title" className="block text-sm font-medium text-white mb-2 font-open">
                                        Blog Title
                                    </label>
                                    <input
                                        type="text"
                                        id="title"
                                        name="title"
                                        placeholder="Enter your blog title"
                                        className="w-full px-4 py-2 border border-white rounded-md focus:outline-none text-white"
                                        value={blogTitle}
                                        onChange={(e) => setBlogTitle(e.target.value)}
                                    />
                                </div>


                                {/* category content */}



                                <label htmlFor="title" className="block text-sm font-medium text-white mb-2 font-open">
                                    Blog filter
                                </label>
                                <div
                                    className="flex w-full flex-wrap"
                                >

                                    {filterCategory.map((item, index) => (
                                        // append to the second push and pop lmao
                                        <div className="inline-block" key={index}>
                                            <div
                                                // add on hover animation later
                                                className="flex items-center bg-stone-200 hover:bg-stone-500 rounded-full border border-neutral-200 px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 mr-1 mb-1 sm:mr-2 sm:mb-2 text-md transition-all"
                                                key={index}
                                                onClick={() => handleCategory(index)}
                                            >
                                                <p className="px-1 sm:px-2 font-open font-semibold">
                                                    {item}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Drop area */}

                                <div
                                    className="w-full min-h-[48px] border-dashed border-2 rounded-xl border-neutral-200 p-1 sm:p-2 md:p-4 flex flex-wrap gap-2 mt-2"
                                >


                                    {categoryItems.map((item, index) => (
                                        <div
                                            className="inline-block"
                                            key={index}
                                        >
                                            <div className="flex items-center bg-stone-200 rounded-full border border-neutral-200 px-2 py-1 sm:px-3 sm:py-1.5 md:px-4 md:py-2 mr-1 mb-1 sm:mr-2 sm:mb-2 text-base font-work font-semibold transition-all">
                                                <p className="">
                                                    {item}
                                                </p>

                                                <button
                                                    className="ml-2 text-black hover:bg-black hover:text-white rounded-full w-6 h-6 flex items-center justify-center transition-colors duration-150 text-base sm:text-lg md:text-xl"
                                                    aria-label="Remove"
                                                    type="button"
                                                    onClick={() => handleRemoveCategory(index)}
                                                >
                                                    <X size={16} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex w-full justify-end mt-2">
                                    {/* TODO TARNSITION INTO ENHANCEMENT SECTION */}
                                    <button
                                        type="button"
                                        className="bg-[rgba(114,114,114,0.15)] border-white border-2 text-white px-2 py-2 rounded-md focus:outline-none
                                                flex self-center hover:bg-[rgba(243,243,243,0.13)] hover:backdrop-blur-sm duration-300
                                            "
                                        onClick={() => {
                                            if (!blogTitle) {
                                                alert("Blog Title Required")
                                            } else {
                                                handleCheckUser()
                                            }
                                        }}
                                    >
                                        Next
                                        <div className="">
                                            <ArrowRight color="white" size={24} />
                                        </div>
                                    </button>
                                </div>
                            </form>


                        </>)}
                </div>
            </div>
        </section>
    )
}