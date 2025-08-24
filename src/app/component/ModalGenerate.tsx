import { useEffect } from "react";

type modalTypes = { 
    aiRespond: string | null, 
    isOpen: boolean, 
    onClose: () => void 
}


export default function ModalGenerate({ aiRespond, isOpen, onClose }: modalTypes ) {
    // Prevent background scrolling when modal is open
   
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(8,8,8,0.13)] overflow-y-auto">

            {/* Height auto */}
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl w-full relative max-w-4xl overflow-y-auto">
                <h2 className="text-xl font-bold mb-4">AI Generated Blog Output</h2>
                <div className="mb-6 whitespace-pre-wrap break-words">
                    {aiRespond || "Generating..."}
                </div>
                <div className="flex justify-end gap-2">
                    <button
                        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                        onClick={onClose}
                    >
                        Close
                    </button>
                    {/* You can add a Save button here if needed */}
                </div>
            </div>
        </div>
    );
}