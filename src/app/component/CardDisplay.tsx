

export default function CardDisplay () {

    // CARD DISPLAY WHEN CLICK
    return (
        <>
            <div className="relative cursor-pointer hover:scale-104 duration-500">
                <div className="
                w-[300px] h-auto 
                rounded-md p-4
                border-2 border-white
                bg-[rgba(41,41,41,0.32)] border-white border-2 shadow-[1px_3px_8px_3px_rgba(0,_0,_0,_0.1)]
                ">
                    {/*
                    TODO
                    Title will render based on the blog title generated
                    */}
                    <div className="min:h-[150px] overflow-hidden">
                        <h1 className="font-open
                        text-2xl font-black text-white
                        ">
                            Too late im already dead
                        </h1>
                    </div>
                    

                    <div className="mt-4">
                        <p className="font-open text-white">
                            Im not tryina ruin you lyfe paking shit 
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}