import { useState } from "react"
import { ArrowLeft } from 'lucide-react';

type blogNextStep = {
    nextBlogStep: boolean | null;
}

// Change any later
export default function AdditionalBlogSteps({ setNextStep, aiInstructions, setAiBlogInstructions, blogAdditionalContent, setBlogAdditionalContent, handlePrompt }: any) {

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
                            className="w-full border-stone-200 border-2 outline:none p-2 rounded-xl resize-none text-white"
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
                            className="w-full border-stone-200 border-2 outline:none p-2 rounded-xl resize-none text-white"
                            placeholder="Ai specific instructions"
                            rows={4}
                            value={aiInstructions}
                            onChange={(e) => setAiBlogInstructions(e.target.value)}
                        >
                        </textarea>
                    </div>

                    <div className="w-full flex justify-between mt-2">
                        <button
                            className="bg-stone-800 text-white px-2 py-2 rounded-md hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2 transition-all duration-300
                                            flex self-center"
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
                            className="bg-stone-800 text-white px-2 py-2 rounded-md hover:bg-stone-700 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:ring-offset-2 transition-all duration-300"
                        >
                            Generate blog
                        </button>
                    </div>
                </form>
            </section>
        </>
    )
}