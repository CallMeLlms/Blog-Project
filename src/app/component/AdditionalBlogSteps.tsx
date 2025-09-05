
import { useState } from "react"
import { ArrowLeft } from 'lucide-react';


type AdditionalBlogStepsPropsTyoes = {
    setNextStep: React.Dispatch<React.SetStateAction<boolean>>
    aiInstructions: string
    setAiBlogInstructions: React.Dispatch<React.SetStateAction<string>>
    blogAdditionalContent: string
    setBlogAdditionalContent: React.Dispatch<React.SetStateAction<string>>
    handlePrompt: (e: React.FormEvent<HTMLFormElement>) => Promise<void>
}

// Change any later
export default function AdditionalBlogSteps({ setNextStep, aiInstructions, setAiBlogInstructions, blogAdditionalContent, setBlogAdditionalContent, handlePrompt }: AdditionalBlogStepsPropsTyoes) {

    return (
        <>
            <section className="">
                <form
                    className=""
                    onSubmit={handlePrompt}
                >

                    {/* Enhance Conent???? */}
                    <div className="w-full ">
                        <label className="block text-sm font-medium text-white mb-2">
                            Additional Content
                        </label>
                        <textarea
                            className="w-full border-stone-200 border-2 outline:none p-2 rounded-xl resize-none text-white focus:outline-none"
                            placeholder="Extra Additional Content"
                            rows={4}
                            value={blogAdditionalContent}
                            onChange={(e) => setBlogAdditionalContent(e.target.value)}
                        >

                        </textarea>
                    </div>

                    {/* Ai Instructions */}
                    <div className="w-full ">
                        <label className="block text-sm font-medium text-white mb-2">
                            Ai instructions
                        </label>
                        <textarea
                            className="w-full border-stone-200 border-2 outline:none p-2 rounded-xl resize-none text-white focus:outline-none"
                            placeholder="Ai specific instructions"
                            rows={4}
                            value={aiInstructions}
                            onChange={(e) => setAiBlogInstructions(e.target.value)}
                        >
                        </textarea>
                    </div>

                    <div className="w-full flex justify-between mt-2">
                        <button
                            className="bg-[rgba(114,114,114,0.15) border-white border-2 text-white px-2 py-2 rounded-md focus:outline-none
                                    flex self-center hover:bg-[rgba(243,243,243,0.3)] hover:backdrop-blur-sm duration-300"
                            type="button"
                            onClick={() => {
                                setNextStep(false)
                            }}
                        >
                            <ArrowLeft color="white" size={24} />
                            Back
                        </button>

                        <button
                            type="submit"
                            className="bg-[rgba(114,114,114,0.15) border-white border-2 text-white px-2 py-2 rounded-md focus:outline-none
                                        self-center hover:bg-[rgba(243,243,243,0.3)] hover:backdrop-blur-sm duration-300"
                        >
                            Generate blog
                        </button>
                    </div>
                </form>
            </section>
        </>
    )
}