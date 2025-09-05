"use client"
import {BlogDataTypes} from '../blogsCreated/page'

type BlogModalProps ={
    blogData: BlogDataTypes | null; 
}

export default function CardDisplay ({blogData} : BlogModalProps) {

    return (
        <>
            <div className="relative cursor-pointer hover:scale-104 duration-500"
            >
                <div className="
                w-[300px] h-auto 
                rounded-md p-4
                bg-[rgba(41,41,41,0.32)] border-white border-2 shadow-[1px_3px_8px_3px_rgba(0,_0,_0,_0.1)]
                ">

                    <div className="min:h-[150px] overflow-hidden">
                        <h1 className="font-open
                        text-2xl font-black text-white
                        ">
          
                            {blogData?.title}
                        </h1>
                    </div>
                    
                    <div className="mt-4">
                        <p className="font-open text-white">
                      
                            {blogData?.introduction}
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}