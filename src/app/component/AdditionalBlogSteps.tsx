import { useState } from "react"
import { ArrowLeft } from 'lucide-react';

type blogNextStep = {
    nextBlogStep: boolean | null;
}


// Change any later
export default function AdditionalBlogSteps({ nextStep, setNextStep, aiInstructions, setAiBlogInstructions, blogAdditionalContent, setBlogAdditionalContent, handlePrompt }: any) {

    return (
        <>
            <section className="">
                <form
                    className=""
                    onSubmit={handlePrompt}
                >
                    {/* <p>
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eligendi quia perspiciatis nam, odio dolor quam?
                    </p> */}

                    <div className="w-full ">
                        <label className="block text-sm font-medium text-stone-700 mb-2">
                            Enhance Content
                        </label>
                        <textarea
                        className="w-full border-grey border-2 outline:none"
                        rows={4}
                        value={blogAdditionalContent}
                        onChange={(e) => setBlogAdditionalContent(e.target.value)}
                        >

                        </textarea>
                    </div>

                    <div className="w-full ">
                        <label className="block text-sm font-medium text-stone-700 mb-2">
                            Ai instructions
                        </label>
                        <textarea
                        className="w-full border-grey border-2 outline:none"
                        rows={4}
                        value={aiInstructions}
                        onChange={(e) => setAiBlogInstructions(e.target.value)}
                        >

                        </textarea>
                    </div>

                    <div className="w-full flex justify-between">
                        <button
                            className="bg-stone-400 cursor-pointer p-2 flex self-center rounded-2xl"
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
                            className="bg-stone-400 cursor-pointer p-2 flex self-center rounded-2xl"
                        >
                            Accept
                        </button>
                    </div>
                </form>
            </section>
        </>
    )
}