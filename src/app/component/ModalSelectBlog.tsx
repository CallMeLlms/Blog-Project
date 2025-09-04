"use client"
import { BlogDataTypes, SectionTypes } from '../blogsCreated/page';

type BlogModalProps = {
    blogData: BlogDataTypes | null; 
    onClose: () => void;
    onSave?: () => Promise<void>;  
    isOpen: boolean;
};

export default function ModalSelectBlog({ isOpen, blogData, onClose }: BlogModalProps) {

    if (!isOpen || !blogData) {
        return null
    }

    return (
        <>
            <div className="fixed inset-0 bg-[rgba(87,87,87,0.12)] bg-opacity-50 z-50 flex justify-center items-center
            bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0"
            >
                <div className=" bg-[rgba(184,184,184,0.21)] w-5xl overflow-y-scroll max-h-[500px] rounded-xl p-4 border-2 border-white ">

                    <div className="flex flex-col justify-evenly p-2">

                        <div className="flex flex-col gap-4">

                            <div className="">
                                <p className="font-open text-[50px] font-semibold text-white">{blogData.title}</p>
                            </div>

                            <div className="">
                                <p className="font-open text-[24px] font-semibold text-white">{blogData.introduction}</p>
                            </div>

                            {blogData.sections.map((item: SectionTypes, index: number) => (
                                <div className=""
                                    key={index}
                                >
                                    <h1 className="font-open text-[30px] font-semibold text-white">{item.heading}</h1>
                                    <p className="font-open text-[24px] font-semibold text-white">{item.content}</p>
                                </div>
                            ))}
                            
                            <div className="">
                                <p className="font-open text-[24px] font-semibold text-white">{blogData.conclusion}</p>
                            </div>
                        </div>

                        <button className="p-2 font-open bg-[rgba(39,39,39,0.08)] rounded-md cursor-pointer pr-6 pl-6 text-white border-white border-2
                                hover:pr-7 hover:pl-8 duration-300 mt-4"
                            onClick={() => {
                                onClose()
                            }}
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}
