"use client"
import { useEffect } from "react";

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

type ModalGeneratePropTypes = {
    aiRespond: AiRespond | null,
    isOpen: boolean | null,
    formattedRespond: (res: AiRespond) => void;
    onClose: () => void
    onSave: () => Promise<void>
}

export default function ModalGenerate({ aiRespond, isOpen, onClose, onSave, formattedRespond}: ModalGeneratePropTypes) {

    useEffect(() => {
        if(aiRespond) {
            formattedRespond(aiRespond)
        }
    }, [aiRespond])

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(8,8,8,0.13)]">

            {/* Height auto */}
            {/* FORMAT AI RESPOND */}
            <div className="bg-white rounded-lg shadow-lg p-8 w-full relative max-w-4xl h-[50%] overflow-y-auto">
                <div className="mb-6 whitespace-pre-wrap break-words flex flex-col gap-4">

                    <h1 className="text-4xl font-bold font-open">{aiRespond?.title}</h1>
                    <p className="font-open whitespace-pre-wrap">{aiRespond?.introduction}</p>

                    {aiRespond?.sections?.map((sec: SectionTypes, i: number) => (
                        <div key={i}
                            className="whitespace-pre-wrap break-words"
                        >
                            <div className="">
                                <h2 className="font-open text-xl font-semibold">{sec.heading}</h2>
                            </div>

                            <div>
                                <p className="font-open text-md">{sec.content}</p>
                            </div>
                        </div>
                    ))}

                    <p className="font-open">{aiRespond?.conclusion}</p>
                </div>
                <div className="flex justify-end gap-2">
                    <button
                        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                        onClick={onClose}
                    >
                        Close
                    </button>



                    {/* save the respond to database */}
                    <button
                        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                        onClick={() => {
                            // formatRespond();
                            onSave()
                            console.log("saved!")
                        }}
                    >
                        Accept
                    </button>
                    {/* You can add a Save button here if needed */}
                </div>
            </div>
        </div>
    );
}