import { useEffect } from "react";

type modalTypes = { 
    aiRespond: string | null, 
    isOpen: boolean, 
    onClose: () => void 
}

 /* 
    boxX < targetWidth || meaning if the box is less than targetWidth is not propbably inside
    
    && boxX + boxWidth > 0 || boxX plus bodWith eg 50 + 50 = 100, is less than 0  
    
    && boxY < targetHeight  || box Y less thatn targetHeight 
    
    && boxY + boxHeight > 0     || box Y less thatn targetHeight

    questions why does it chekc if its less than zero??
 */


export default function ModalGenerate({ aiRespond, isOpen, onClose }: any ) {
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(8,8,8,0.13)]">

            {/* Height auto */}
            {/* FORMAT AI RESPOND */}
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-4xl w-full relative max-w-4xl h-[50%] overflow-y-auto">
                <h2 className="text-xl font-bold mb-4">AI Generated Blog Output</h2>
                <div className="mb-6 whitespace-pre-wrap break-words">
                    <h1 className="text-2xl font-bold">{aiRespond?.title}</h1>
                    <p>{aiRespond?.introduction}</p>
                    {aiRespond?.sections?.map((sec : any, i : any) => (
                        
                        <div key={i}>
                        <h2>{sec.heading}</h2>
                        <p>{sec.content}</p>
                        </div>
                    ))}

                    <p>{aiRespond?.conclusion}</p>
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